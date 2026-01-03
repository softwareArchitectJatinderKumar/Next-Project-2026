// 'use client';

// import { useEffect } from 'react';

// export default function DevtoolsBlocker() {
//   useEffect(() => {
//     // Check if the environment is production
//     if (process.env.NODE_ENV === 'production') {
//       const closeTab = () => {
//         // Try to close tab (works only if script opened it)
//         const win = window.open('', '_self');
//         win?.close();

//         // If browser blocks close, redirect immediately
//         document.body.innerHTML = '<h1 style="text-align:center;margin-top:50vh;">Access Denied</h1>';
//         window.location.href = 'https://google.com';
//       };

//       const detectDevToolsOpen = () => {
//         const threshold = 160;
//         const isOpen =
//           window.outerWidth - window.innerWidth > threshold ||
//           window.outerHeight - window.innerHeight > threshold;

//         if (isOpen) {
//           closeTab();
//         }
//       };

//       const blockContextMenu = (e: MouseEvent) => e.preventDefault();

//       const blockKeys = (e: KeyboardEvent) => {
//         // Prevent common shortcuts for opening DevTools
//         if (
//           e.key === 'F12' ||
//           (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
//           (e.ctrlKey && e.key.toUpperCase() === 'U')
//         ) {
//           e.preventDefault();
//           closeTab(); // Attempt to close tab immediately if the key is pressed
//         }
//       };

//       // Check immediately after page load
//       detectDevToolsOpen();

//       // Keep checking every 500ms to detect DevTools if opened after page load
//       const interval = setInterval(detectDevToolsOpen, 500);

//       // Event listeners to block right-click and certain key combinations
//       document.addEventListener('contextmenu', blockContextMenu);
//       document.addEventListener('keydown', blockKeys);

//       // Cleanup on unmount
//       return () => {
//         document.removeEventListener('contextmenu', blockContextMenu);
//         document.removeEventListener('keydown', blockKeys);
//         clearInterval(interval);
//       };
//     }
//   }, []);

//   return null;
// }




'use client';

import { useEffect, useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

export default function DevtoolsSnackBar() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;

    let timer: number | undefined;

    const showSnack = (msg: string) => {
      setMessage(msg);
      setOpen(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setOpen(false), 1000);
    };

    // Safer DevTools "heuristic" (not 100% reliable)
    const detectDevTools = () => {
      const threshold = 200; // bigger to reduce false positives
      const widthDiff = Math.abs(window.outerWidth - window.innerWidth);
      const heightDiff = Math.abs(window.outerHeight - window.innerHeight);

      if (widthDiff > threshold || heightDiff > threshold) {
        showSnack('DevTools detected!');
      }
    };

    // Keyboard & context menu detection
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();

      if (key === 'F12') {
        e.preventDefault();
        showSnack('F12 disabled');
      }

      if (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(key)) {
        e.preventDefault();
        showSnack('DevTools shortcut disabled');
      }

      if (e.ctrlKey && key === 'U') {
        e.preventDefault();
        showSnack('Viewing source disabled');
      }
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      showSnack('Right click disabled');
    };

    // Run check every second
    const interval = setInterval(detectDevTools, 1000);

    document.addEventListener('keydown', onKeyDown, { passive: false });
    document.addEventListener('contextmenu', onContextMenu);

    return () => {
      clearInterval(interval);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('contextmenu', onContextMenu);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <Snackbar
      open={open}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert severity="warning" variant="filled" sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  );
}
