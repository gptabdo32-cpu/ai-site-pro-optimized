// Service Worker Registration and Management

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((registration) => {
        console.log('Service Worker registered:', registration);

        // Check for updates periodically
        setInterval(() => {
          registration.update();
        }, 60000); // Check every minute

        // Listen for updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'activated') {
              // Notify user about update
              if (confirm('New version available! Reload to update?')) {
                window.location.reload();
              }
            }
          });
        });
      })
      .catch((error) => {
        console.error('Service Worker registration failed:', error);
      });

    // Handle messages from Service Worker
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data.type === 'UPDATE_AVAILABLE') {
        console.log('Update available:', event.data.version);
        // Show update notification
        showUpdateNotification(event.data.version);
      }
    });
  });

  // Handle controller change
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    console.log('Service Worker controller changed');
  });
}

// Offline detection
window.addEventListener('offline', () => {
  console.log('Application is offline');
  showOfflineNotification();
});

window.addEventListener('online', () => {
  console.log('Application is back online');
  hideOfflineNotification();
  // Trigger background sync if available
  if ('serviceWorker' in navigator && 'SyncManager' in window) {
    navigator.serviceWorker.ready.then((registration) => {
      registration.sync.register('sync-actions');
    });
  }
});

// Notification functions
function showUpdateNotification(version) {
  const notification = document.createElement('div');
  notification.id = 'update-notification';
  notification.className =
    'fixed bottom-4 right-4 bg-neon-cyan text-tech-darker p-4 rounded-lg shadow-lg z-50 max-w-sm';
  notification.innerHTML = `
    <div class="flex items-center justify-between gap-4">
      <div>
        <p class="font-semibold">Update Available</p>
        <p class="text-sm opacity-90">Version ${version} is ready</p>
      </div>
      <button onclick="window.location.reload()" class="px-4 py-2 bg-tech-darker rounded hover:opacity-80 transition font-semibold">
        Update
      </button>
    </div>
  `;
  document.body.appendChild(notification);

  // Auto-remove after 10 seconds
  setTimeout(() => {
    notification.remove();
  }, 10000);
}

function showOfflineNotification() {
  if (document.getElementById('offline-notification')) return;

  const notification = document.createElement('div');
  notification.id = 'offline-notification';
  notification.className =
    'fixed top-0 left-0 right-0 bg-neon-pink text-white p-4 text-center z-50';
  notification.innerHTML =
    '<p class="font-semibold">You are offline - some features may be limited</p>';
  document.body.appendChild(notification);
}

function hideOfflineNotification() {
  const notification = document.getElementById('offline-notification');
  if (notification) {
    notification.remove();
  }
}

// Request Idle Callback polyfill
if (!('requestIdleCallback' in window)) {
  window.requestIdleCallback = function (callback, options) {
    const start = Date.now();
    return setTimeout(function () {
      callback({
        didTimeout: false,
        timeRemaining: function () {
          return Math.max(0, 50 - (Date.now() - start));
        },
      });
    }, 1);
  };

  window.cancelIdleCallback = function (id) {
    clearTimeout(id);
  };
}

// Performance monitoring
if ('PerformanceObserver' in window) {
  // Monitor Core Web Vitals
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      console.log(`${entry.name}: ${entry.value}`);
    }
  });

  observer.observe({
    entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'],
  });
}

// Preload critical resources
function preloadResources() {
  const preloadLinks = [
    { rel: 'preload', as: 'style', href: '/styles.css' },
    { rel: 'preload', as: 'script', href: '/main.js' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
  ];

  preloadLinks.forEach((link) => {
    const el = document.createElement('link');
    Object.assign(el, link);
    document.head.appendChild(el);
  });
}

// Call preload on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', preloadResources);
} else {
  preloadResources();
}

// Enable compression support detection
function detectCompressionSupport() {
  const supportsBrotli = /\bbr\b/.test(navigator.userAgent);
  const supportsGzip = true; // All browsers support gzip

  return {
    brotli: supportsBrotli,
    gzip: supportsGzip,
  };
}

// Log compression support
console.log('Compression support:', detectCompressionSupport());
