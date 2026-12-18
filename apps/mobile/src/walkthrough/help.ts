import { Alert, Linking } from 'react-native';

// shortcut: placeholder contact details until the owner supplies real ones; replace before launch (D91).
export const support = { whatsapp: '201000000000', email: 'support@khatwa.example' };

/** "Need help?": WhatsApp or email, with the topic (and booking ref) already written. */
export function help(topic: string) {
  const text = 'Hi Khatwa, I need help with ' + topic + '.';
  Alert.alert('Contact Khatwa support', 'Choose how to reach us.', [
    {
      text: 'WhatsApp',
      onPress: () =>
        void Linking.openURL(`https://wa.me/${support.whatsapp}?text=${encodeURIComponent(text)}`).catch(() =>
          Alert.alert('WhatsApp isn’t available', 'Email ' + support.email + ' instead.'),
        ),
    },
    {
      text: 'Email',
      onPress: () =>
        void Linking.openURL(`mailto:${support.email}?subject=${encodeURIComponent(text)}`).catch(() =>
          Alert.alert('No mail app', 'Write to ' + support.email + '.'),
        ),
    },
    { text: 'Cancel', style: 'cancel' },
  ]);
}
