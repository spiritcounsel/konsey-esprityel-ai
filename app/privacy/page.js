export const metadata = { title: 'Privacy, Konsey Espirityèl' };
export default function Privacy() {
  return <main className="doc" style={{ display: 'block', width: 'auto', minHeight: 0 }}>
    <h1>Privacy</h1>
    <h2>What you write to Sanktyè</h2>
    <p>Your message, and the last few messages of the same conversation, are sent to an AI service (Claude, made by Anthropic) so it can write a reply. This website does not save your message or the reply on its server. The AI service has its own rules about how long it keeps data. Please leave out names and private details.</p>
    <h2>What stays on your device</h2>
    <p>Your language, journal, candles and rosary progress are kept in this browser only. Clearing your browser data erases them, and anyone who uses this device can see them.</p>
    <h2>Accounts</h2>
    <p>Signing in is optional and is handled by Clerk, which keeps your sign-in details. Your messages, journal and candles are not linked to your account.</p>
    <h2>Limits on use</h2>
    <p>To prevent abuse, the server briefly counts requests by internet address. The count is held in memory. Our hosting company may keep its own connection logs.</p>
    <h2>Sanktyè is AI</h2>
    <p>Sanktyè is not a priest or counselor and cannot hear confession. In the US, call or text 988 in a crisis, or 911 in immediate danger.</p>
    <p><a href="/">Back</a></p>
  </main>;
}
