// useContactForm.js — Estado adaptativo por área/temas, validaciones reales y persistencia segura al recargar
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getContactAreaConfig } from '@/data/contactTopicsData';
import {
  CONSULTATION_MODALITIES,
  CONSULTATION_URGENCIES,
} from '@/data/studioConfig';
import {
  buildContactWhatsAppMessage,
  buildContactWhatsAppUrl,
} from '@/lib/contact';
import { readStorage, writeStorage } from '@/lib/storage';
import {
  formatTucumanPhone,
  generateReferenceCode,
  isValidSavedConsultation,
  validateContactForm,
} from '@/lib/validators';
import { useCopyFeedback } from './useCopyFeedback';

const CONSULTATION_STORAGE_KEY = 'martinez_consultations_v1';

export function useContactForm({
  preselectedArea,
  diagnosticContext,
  highlightToken,
  onClearContext,
}) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedTopicIds, setSelectedTopicIds] = useState([]);
  const [modality, setModality] = useState(CONSULTATION_MODALITIES[0].value);
  const [urgency, setUrgency] = useState(CONSULTATION_URGENCIES[1].value);

  const [touched, setTouched] = useState({
    name: false,
    phone: false,
    email: false,
    notes: false,
  });
  const [shake, setShake] = useState({ name: false, phone: false, email: false });
  const [highlighted, setHighlighted] = useState(false);

  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [lastSavedRecord, setLastSavedRecord] = useState(null);
  const { copied, copyText } = useCopyFeedback();

  const nameInputRef = useRef(null);

  const areaConfig = useMemo(() => getContactAreaConfig(preselectedArea), [preselectedArea]);

  // Al cambiar de área, descartamos temas específicos que no pertenecen a la nueva área
  useEffect(() => {
    const allowedIds = new Set(areaConfig.topics.map((t) => t.id));
    setSelectedTopicIds((prev) => prev.filter((id) => allowedIds.has(id)));
    setSubmittedRecord(null);
  }, [areaConfig]);

  // Recuperación segura al recargar (F5): valida la estructura antes de hidratar
  useEffect(() => {
    const stored = readStorage(CONSULTATION_STORAGE_KEY, []);
    if (Array.isArray(stored)) {
      const validFirst = stored.find(isValidSavedConsultation);
      if (validFirst) setLastSavedRecord(validFirst);
    }
  }, []);

  useEffect(() => {
    if (!highlightToken) return undefined;
    setSubmittedRecord(null);
    setHighlighted(true);
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 320);
    const clearTimer = window.setTimeout(() => setHighlighted(false), 900);
    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(clearTimer);
    };
  }, [highlightToken]);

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

  const validation = validateContactForm({ name, phone, email, notes });

  const formPayload = {
    name,
    company,
    phone,
    email,
    area: preselectedArea,
    topics: selectedTopicLabels,
    modality,
    urgency,
    notes,
    diagnosticContext: diagnosticContext || undefined,
  };

  const liveMessage = buildContactWhatsAppMessage(formPayload);
  const liveWhatsAppUrl = buildContactWhatsAppUrl(formPayload);

  const toggleTopic = useCallback((topicId) => {
    setSubmittedRecord(null);
    setSelectedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  }, []);

  const handleFieldChange = useCallback((field, rawValue) => {
    setSubmittedRecord(null);
    if (field === 'name') setName(rawValue);
    else if (field === 'company') setCompany(rawValue);
    else if (field === 'phone') setPhone(formatTucumanPhone(rawValue));
    else if (field === 'email') setEmail(rawValue);
    else if (field === 'notes') setNotes(rawValue);
    else if (field === 'modality') setModality(rawValue);
    else if (field === 'urgency') setUrgency(rawValue);
  }, []);

  const handleFieldBlur = useCallback(
    (field) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      if (field === 'name' && !validation.fields.name.valid) triggerShake('name');
      if (field === 'phone' && !validation.fields.phone.valid) triggerShake('phone');
      if (field === 'email' && !validation.fields.email.valid) triggerShake('email');
    },
    [triggerShake, validation.fields]
  );

  const handleCopyMessage = useCallback(
    (overrideText) => {
      const text = overrideText ?? submittedRecord?.message ?? liveMessage;
      copyText(text);
    },
    [copyText, liveMessage, submittedRecord]
  );

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      setTouched({ name: true, phone: true, email: true, notes: true });

      if (!validation.fields.name.valid) triggerShake('name');
      if (!validation.fields.phone.valid) triggerShake('phone');
      if (!validation.fields.email.valid) triggerShake('email');
      if (!validation.valid) return;

      const record = {
        id: generateReferenceCode('CON'),
        createdAt: new Date().toLocaleString('es-AR', {
          day: '2-digit',
          month: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }),
        name: name.trim(),
        company: company.trim(),
        area: preselectedArea,
        topics: selectedTopicLabels,
        modality,
        urgency,
        message: liveMessage,
        whatsappUrl: liveWhatsAppUrl,
      };

      setSubmittedRecord(record);
      setLastSavedRecord(record);

      const prevList = readStorage(CONSULTATION_STORAGE_KEY, []);
      const safePrev = Array.isArray(prevList) ? prevList.filter(isValidSavedConsultation) : [];
      writeStorage(CONSULTATION_STORAGE_KEY, [record, ...safePrev].slice(0, 5));

      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(liveMessage).catch(() => { });
      }
    },
    [
      company,
      liveMessage,
      liveWhatsAppUrl,
      modality,
      name,
      preselectedArea,
      selectedTopicLabels,
      triggerShake,
      urgency,
      validation,
    ]
  );

  const handleReset = useCallback(() => {
    setName('');
    setCompany('');
    setPhone('');
    setEmail('');
    setNotes('');
    setSelectedTopicIds([]);
    setTouched({ name: false, phone: false, email: false, notes: false });
    setSubmittedRecord(null);
    onClearContext?.();
    window.setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 60);
  }, [onClearContext]);

  return {
    areaConfig,
    selectedTopicIds,
    values: { name, company, phone, email, notes, modality, urgency },
    touched,
    shake,
    highlighted,
    validation,
    liveMessage,
    liveWhatsAppUrl,
    submittedRecord,
    lastSavedRecord,
    copied,
    nameInputRef,
    toggleTopic,
    handleFieldChange,
    handleFieldBlur,
    handleCopyMessage,
    handleSubmit,
    handleReset,
  };
}
