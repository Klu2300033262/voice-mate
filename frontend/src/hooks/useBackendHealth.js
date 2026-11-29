import { useEffect, useState } from 'react';
import { fetchHealth } from '../services/api.js';

const POLL_INTERVAL_MS = 30000;

/**
 * Polls the backend health endpoint and reports connection status.
 * status: 'checking' | 'connected' | 'disconnected'
 */
export default function useBackendHealth() {
  const [state, setState] = useState({ status: 'checking', info: null });

  useEffect(() => {
    const controller = new AbortController();
    let timerId;

    async function check() {
      try {
        const info = await fetchHealth({ signal: controller.signal });
        setState({ status: 'connected', info });
      } catch (error) {
        if (error.name !== 'AbortError') {
          setState({ status: 'disconnected', info: null });
        }
      }
      timerId = setTimeout(check, POLL_INTERVAL_MS);
    }

    check();

    return () => {
      controller.abort();
      clearTimeout(timerId);
    };
  }, []);

  return state;
}
