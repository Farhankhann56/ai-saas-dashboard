/** @param {{ name: string }} data */
export function welcomeTemplate({ name }) {
  return `
    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
      <h2>Welcome, ${name} 👋</h2>
      <p>Your AI SaaS Dashboard account is ready. You can now sign in and start using AI Chat, the Email Writer, and the other tools.</p>
    </div>
  `;
}
