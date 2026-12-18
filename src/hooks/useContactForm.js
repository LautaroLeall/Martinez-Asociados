// useContactForm.js — Flujo estricto de 3 pasos: Datos + Sheets/Excel -> Transferencia $20.000 -> WhatsApp
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getContactAreaConfig } from '@/data/contactTopicsData';
import { CONSULTATION_CHANNELS } from '@/data/studioConfig';
import {
  buildCombinedReason,
  buildContactWhatsAppMessage,
  buildContactWhatsAppUrl,
} from '@/lib/contact';
import {
  buildLeadSheetPayload,
  confirmLeadPaymentInSheets,
  submitLeadToSheets,
} from '@/lib/leadsApi';
import { readStorage, writeStorage } from '@/lib/storage';
import {
  canUnlockWhatsApp,
  formatTucumanPhone,
  generateReferenceCode,
  isValidSavedConsultation,
  validateContactForm,
  validatePaymentConfirmation,
} from '@/lib/validators';
import { useCopyFeedback } from './useCopyFeedback';

const CONSULTATION_STORAGE_KEY = 'martinez_consultations_v2';

const INITIAL_TOUCHED = {
  area: false,
  firstName: false,
  lastName: false,
  email: false,
  phone: false,
  channel: false,
  reason: false,
};

export function useContactForm({
  preselectedArea,
  prefillReason = '',
  diagnosticContext = '',
  highlightToken = 0,
  onClearContext,
}) {
  const [step, setStep] = useState(1);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [channel, setChannel] = useState(CONSULTATION_CHANNELS[0].value);
  const [selectedTopicIds, setSelectedTopicIds] = useState([]);
  const [reason, setReason] = useState('');

  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [shake, setShake] = useState({});
  const [highlighted, setHighlighted] = useState(false);

  const [isSavingStep1, setIsSavingStep1] = useState(false);
  const [savedLead, setSavedLead] = useState(null);

  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState('');
  const [paymentTouched, setPaymentTouched] = useState(false);
  const [isConfirmingPayment, setIsConfirmingPayment] = useState(false);
  const [step3Confirmed, setStep3Confirmed] = useState(false);

  const [lastSavedRecord, setLastSavedRecord] = useState(null);
  const { copied, copyText } = useCopyFeedback();
  const firstNameInputRef = useRef(null);

  const areaConfig = useMemo(() => getContactAreaConfig(preselectedArea), [preselectedArea]);

  // Al cambiar de área, conservamos solo temas que pertenezcan a esa área
  useEffect(() => {
    const allowedIds = new Set(areaConfig.topics.map((t) => t.id));
    setSelectedTopicIds((prev) => prev.filter((id) => allowedIds.has(id)));
  }, [areaConfig]);

  // Precarga automática de motivo/tema cuando el usuario llega desde Servicios, Diagnóstico o Vencimientos
  useEffect(() => {
    if (!highlightToken) return undefined;

    if (prefillReason) {
      const matchedTopic = areaConfig.topics.find(
        (t) => t.label.toLowerCase() === prefillReason.trim().toLowerCase()
      );
      if (matchedTopic) {
        setSelectedTopicIds([matchedTopic.id]);
      } else {
        setReason(prefillReason);
      }
    }

    setStep(1);
    setSavedLead(null);
    setPaymentConfirmed(false);
    setReceiptNumber('');
    setPaymentTouched(false);
    setStep3Confirmed(false);
    setHighlighted(true);

    const focusTimer = window.setTimeout(() => {
      firstNameInputRef.current?.focus({ preventScroll: true });
    }, 280);
    const clearTimer = window.setTimeout(() => setHighlighted(false), 900);

    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(clearTimer);
    };
  }, [highlightToken, prefillReason, areaConfig.topics]);

  // Recuperación segura al recargar (F5)
  useEffect(() => {
    const stored = readStorage(CONSULTATION_STORAGE_KEY, []);
    if (Array.isArray(stored)) {
      const validFirst = stored.find(isValidSavedConsultation);
      if (validFirst) setLastSavedRecord(validFirst);
    }
  }, []);

  const triggerShake = useCallback((field) => {
    setShake((prev) => ({ ...prev, [field]: true }));
    window.setTimeout(() => {
      setShake((prev) => ({ ...prev, [field]: false }));
    }, 280);
  }, []);

  const selectedTopicLabels = useMemo(() => {
    return areaConfig.topics
      .filter((topic) => selectedTopicIds.includes(topic.id))
      .map((topic) => topic.label);
  }, [areaConfig.topics, selectedTopicIds]);

  const validation = validateContactForm({
    area: preselectedArea,
    firstName,
    lastName,
    email,
    phone,
    channel,
    reason,
    topics: selectedTopicLabels,
  });

  const paymentValidation = validatePaymentConfirmation({
    confirmed: paymentConfirmed,
    receiptNumber,
  });

  const whatsappUnlocked = canUnlockWhatsApp({
    step1Saved: Boolean(savedLead),
    paymentConfirmed: step3Confirmed,
    referenceId: savedLead?.id,
  });

  const finalWhatsAppMessage = useMemo(() => {
    if (!savedLead) return '';
    return buildContactWhatsAppMessage({
      referenceId: savedLead.id,
      firstName: savedLead.firstName,
      lastName: savedLead.lastName,
      area: savedLead.area,
      channel: savedLead.channel,
      email: savedLead.email,
      phone: savedLead.phone,
      topics: savedLead.topics,
      reason: savedLead.reason,
      receiptNumber,
      diagnosticContext: savedLead.diagnosticContext,
    });
  }, [savedLead, receiptNumber]);

  const finalWhatsAppUrl = useMemo(() => {
    if (!whatsappUnlocked) return null;
    return buildContactWhatsAppUrl({
      referenceId: savedLead.id,
      firstName: savedLead.firstName,
      lastName: savedLead.lastName,
      area: savedLead.area,
      channel: savedLead.channel,
      email: savedLead.email,
      phone: savedLead.phone,
      topics: savedLead.topics,
      reason: savedLead.reason,
      receiptNumber,
      diagnosticContext: savedLead.diagnosticContext,
    });
  }, [whatsappUnlocked, savedLead, receiptNumber]);

  const toggleTopic = useCallback((topicId) => {
    setSelectedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  }, []);

  const handleFieldChange = useCallback((field, rawValue) => {
    if (field === 'firstName') setFirstName(rawValue);
    else if (field === 'lastName') setLastName(rawValue);
    else if (field === 'email') setEmail(rawValue);
    else if (field === 'phone') setPhone(formatTucumanPhone(rawValue));
    else if (field === 'channel') setChannel(rawValue);
    else if (field === 'reason') setReason(rawValue);
  }, []);

  const handleFieldBlur = useCallback(
    (field) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      if (validation.fields[field] && !validation.fields[field].valid) {
        triggerShake(field);
      }
    },
    [triggerShake, validation.fields]
  );

  // Paso 1 -> Guarda automáticamente en Excel / Google Sheets (o fallback local) y habilita Paso 2
  const handleSubmitStep1 = useCallback(
    async (event) => {
      event.preventDefault();
      setTouched({
        area: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        channel: true,
        reason: true,
      });

      Object.entries(validation.fields).forEach(([key, res]) => {
        if (!res.valid) triggerShake(key);
      });

      if (!validation.valid) return;

      setIsSavingStep1(true);
      const referenceId = generateReferenceCode('CON');
      const leadPayload = buildLeadSheetPayload({
        referenceId,
        area: preselectedArea,
        responsable: areaConfig.lead,
        firstName,
        lastName,
        email,
        phone,
        channel,
        topics: selectedTopicLabels,
        reason,
        diagnosticContext,
      });

      const syncResult = await submitLeadToSheets(leadPayload);

      const record = {
        id: referenceId,
        createdAt: new Date().toLocaleString('es-AR', {
          day: '2-digit',
          month: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }),
        area: preselectedArea,
        responsable: areaConfig.lead,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        channel,
        topics: selectedTopicLabels,
        reason: reason.trim(),
        combinedReason: buildCombinedReason(selectedTopicLabels, reason),
        diagnosticContext: diagnosticContext || '',
        syncMode: syncResult.mode,
        message: buildContactWhatsAppMessage({
          referenceId,
          firstName,
          lastName,
          area: preselectedArea,
          channel,
          email,
          phone,
          topics: selectedTopicLabels,
          reason,
          diagnosticContext,
        }),
      };

      setSavedLead(record);
      setLastSavedRecord(record);

      const prevList = readStorage(CONSULTATION_STORAGE_KEY, []);
      const safePrev = Array.isArray(prevList) ? prevList.filter(isValidSavedConsultation) : [];
      writeStorage(CONSULTATION_STORAGE_KEY, [record, ...safePrev].slice(0, 5));

      setIsSavingStep1(false);
      setStep(2);
    },
    [
      areaConfig.lead,
      channel,
      diagnosticContext,
      email,
      firstName,
      lastName,
      phone,
      preselectedArea,
      reason,
      selectedTopicLabels,
      triggerShake,
      validation,
    ]
  );

  // Paso 2 -> Confirma transferencia de $20.000, actualiza Sheets/Excel y habilita Paso 3 (WhatsApp)
  const handleConfirmPayment = useCallback(
    async (event) => {
      event.preventDefault();
      setPaymentTouched(true);

      if (!savedLead || !paymentValidation.valid) {
        return;
      }

      setIsConfirmingPayment(true);
      await confirmLeadPaymentInSheets({
        referencia: savedLead.id,
        comprobante: receiptNumber.trim(),
      });

      setStep3Confirmed(true);
      setIsConfirmingPayment(false);
      setStep(3);
    },
    [paymentValidation.valid, receiptNumber, savedLead]
  );

  const handleEditStep1 = useCallback(() => {
    setStep(1);
    setStep3Confirmed(false);
  }, []);

  const handleCopyMessage = useCallback(
    (overrideText) => {
      copyText(overrideText ?? finalWhatsAppMessage);
    },
    [copyText, finalWhatsAppMessage]
  );

  const handleReset = useCallback(() => {
    setStep(1);
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setChannel(CONSULTATION_CHANNELS[0].value);
    setSelectedTopicIds([]);
    setReason('');
    setTouched(INITIAL_TOUCHED);
    setSavedLead(null);
    setPaymentConfirmed(false);
    setReceiptNumber('');
    setPaymentTouched(false);
    setStep3Confirmed(false);
    onClearContext?.();
    window.setTimeout(() => firstNameInputRef.current?.focus({ preventScroll: true }), 60);
  }, [onClearContext]);

  return {
    step,
    areaConfig,
    selectedTopicIds,
    values: { firstName, lastName, email, phone, channel, reason },
    touched,
    shake,
    highlighted,
    validation,
    isSavingStep1,
    savedLead,
    paymentConfirmed,
    receiptNumber,
    paymentTouched,
    paymentValidation,
    isConfirmingPayment,
    whatsappUnlocked,
    finalWhatsAppMessage,
    finalWhatsAppUrl,
    lastSavedRecord,
    copied,
    firstNameInputRef,
    setPaymentConfirmed,
    setReceiptNumber,
    toggleTopic,
    handleFieldChange,
    handleFieldBlur,
    handleSubmitStep1,
    handleConfirmPayment,
    handleEditStep1,
    handleCopyMessage,
    handleReset,
  };
}
