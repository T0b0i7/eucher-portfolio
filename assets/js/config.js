/* Configuration publique Supabase (clé publishable, déjà publique).
   Partagée par index.html et project.html. Aucun secret ici. */
window.EA_SUPABASE = {
  url: 'https://pwpfoqgiltdgdlaazdjc.supabase.co',
  key: 'sb_publishable_zJ1a7eLIzCj2RB5WG1DLCQ_0HUG4bK0',
  owner: 'T0b0i7'
};
/* E-mail : copie des messages du formulaire de contact (EmailJS).
   Crée un compte gratuit sur https://www.emailjs.com, puis renseigne :
   - publicKey  : Account → API Keys
   - serviceId  : Email Services → ton service Gmail (abattieucher@gmail.com)
   - templateId : Email Templates → modèle avec les variables {{from_name}}, {{from_email}}, {{subject}}, {{message}} */
window.EA_EMAIL = {
  publicKey: 'IQDZqG-zJTHBfmQTe',
  serviceId: 'service_8y4ryan',
  templateId: 'template_9bz7l7l'
};
