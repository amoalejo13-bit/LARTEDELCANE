@import "tailwindcss";

@theme {
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  
  --color-ios-bg: #F2F2F7;
  --color-ios-card: #FFFFFF;
  --color-ios-text: #1C1C1E;
  --color-ios-text-muted: #8E8E93;
  --color-ios-border: #E5E5EA;
  --color-ios-blue: #007AFF;
  --color-ios-green: #34C759;
  --color-ios-orange: #FF9500;
  --color-ios-red: #FF3B30;
}

body {
  background-color: var(--color-ios-bg);
  color: var(--color-ios-text);
  -webkit-font-smoothing: antialiased;
}

/* Hide scrollbar for a cleaner iOS-like experience */
::-webkit-scrollbar {
  display: none;
}
* {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
