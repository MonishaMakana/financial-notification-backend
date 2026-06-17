import { Locale, NotificationEvent } from './types';
import { LOCALE_STRINGS } from './utils';

const templates: Record<string, Record<Locale, string>> = {
  transaction_alert: {
    en: '{{greeting}} {{name}}, your transaction of {{amount}} has been processed. {{signature}}',
    hi: '{{greeting}} {{name}}, आपका {{amount}} लेन-देन सफलतापूर्वक संसाधित हो चुका है। {{signature}}',
    es: '{{greeting}} {{name}}, su transacción de {{amount}} ha sido procesada. {{signature}}',
    fr: '{{greeting}} {{name}}, votre transaction de {{amount}} a été traitée. {{signature}}'
  },
  sip_reminder: {
    en: '{{greeting}} {{name}}, your SIP for {{scheme}} is due on {{date}}. {{signature}}',
    hi: '{{greeting}} {{name}}, आपका {{scheme}} के लिए SIP {{date}} को बकाया है। {{signature}}',
    es: '{{greeting}} {{name}}, su SIP para {{scheme}} vence el {{date}}. {{signature}}',
    fr: '{{greeting}} {{name}}, votre SIP pour {{scheme}} est dû le {{date}}. {{signature}}'
  },
  price_alert: {
    en: '{{greeting}} {{name}}, {{symbol}} has moved {{change}} today. View details now. {{signature}}',
    hi: '{{greeting}} {{name}}, {{symbol}} ने आज {{change}} का परिवर्तन दिखाया है। विवरण देखें। {{signature}}',
    es: '{{greeting}} {{name}}, {{symbol}} se ha movido {{change}} hoy. Ver detalles ahora. {{signature}}',
    fr: "{{greeting}} {{name}}, {{symbol}} a bougé de {{change}} aujourd'hui. Voir les détails maintenant. {{signature}}"
  },
  regulatory_notice: {
    en: '{{greeting}} {{name}}, a regulatory notice is available for your account. Please review it immediately. {{signature}}',
    hi: '{{greeting}} {{name}}, आपके खाते के लिए एक नियामक सूचना उपलब्ध है। कृपया इसे तुरंत देखें। {{signature}}',
    es: '{{greeting}} {{name}}, un aviso regulatorio está disponible para su cuenta. Revíselo inmediatamente. {{signature}}',
    fr: '{{greeting}} {{name}}, un avis réglementaire est disponible pour votre compte. Veuillez le consulter immédiatement. {{signature}}'
  },
  default: {
    en: '{{greeting}} {{name}}, an update is available for {{type}}. {{signature}}',
    hi: '{{greeting}} {{name}}, {{type}} के लिए एक अपडेट उपलब्ध है। {{signature}}',
    es: '{{greeting}} {{name}}, hay una actualización disponible para {{type}}. {{signature}}',
    fr: '{{greeting}} {{name}}, une mise à jour est disponible pour {{type}}. {{signature}}'
  }
};

export function renderTemplate(event: NotificationEvent): string {
  const locale = event.locale;
  const template = templates[event.type]?.[locale] || templates.default[locale];
  const localization = LOCALE_STRINGS[locale];

  return Object.entries({
    greeting: localization.greeting,
    signature: localization.signature,
    type: event.type,
    ...event.payload
  }).reduce((message, [key, value]) => {
    return message.replace(new RegExp(`{{${key}}}`, 'g'), String(value));
  }, template);
}
