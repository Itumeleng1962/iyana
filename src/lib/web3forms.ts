const WEB3FORMS_URL = 'https://api.web3forms.com/submit'

export type Web3FormsResult = { ok: true } | { ok: false; message: string }

/**
 * Sends form data to Web3Forms (https://web3forms.com) — works from static Vite sites.
 * Set VITE_WEB3FORMS_ACCESS_KEY in `.env` (get a free key from the dashboard).
 */
export async function submitToWeb3Forms(
  fields: Record<string, string>
): Promise<Web3FormsResult> {
  const access_key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
  if (!access_key) {
    return {
      ok: false,
      message:
        'This form is not connected yet. Add VITE_WEB3FORMS_ACCESS_KEY to your project .env file.',
    }
  }

  try {
    const res = await fetch(WEB3FORMS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key, ...fields }),
    })
    const data = (await res.json()) as { success?: boolean; message?: string }
    if (data.success) return { ok: true }
    return { ok: false, message: data.message || 'Could not send your message. Please try again.' }
  } catch {
    return { ok: false, message: 'Network error. Check your connection and try again.' }
  }
}
