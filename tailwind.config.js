export default {
    content: [
      "./index.html",
      "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
      fontSize: {
        sm: ['0.75rem', '1rem'],
        xs: ['0.625rem', '0.75rem'],
      },
      borderRadius: {
        'lg': '0.75rem',
        'md': '0.25rem',
        'full': '100%',
        DEFAULT: '0.25rem'
      },
      extend: {
        colors: {
  // Background colors
  'figma-bg': 'var(--figma-color-bg)',
  'figma-bg-secondary': 'var(--figma-color-bg-secondary)',
  'figma-bg-tertiary': 'var(--figma-color-bg-tertiary)',
  'figma-bg-hover': 'var(--figma-color-bg-hover)',
  'figma-bg-pressed': 'var(--figma-color-bg-pressed)',
  'figma-bg-selected': 'var(--figma-color-bg-selected)',
  'figma-bg-selected-hover': 'var(--figma-color-bg-selected-hover)',
  'figma-bg-selected-pressed': 'var(--figma-color-bg-selected-pressed)',
  'figma-bg-selected-secondary': 'var(--figma-color-bg-selected-secondary)',
  'figma-bg-selected-tertiary': 'var(--figma-color-bg-selected-tertiary)',
  'figma-bg-selected-strong': 'var(--figma-color-bg-selected-strong)',
  'figma-bg-inverse': 'var(--figma-color-bg-inverse)',
  'figma-bg-onselected': 'var(--figma-color-bg-onselected)',
  'figma-bg-onselected-hover': 'var(--figma-color-bg-onselected-hover)',
  'figma-bg-onselected-pressed': 'var(--figma-color-bg-onselected-pressed)',
  
  // Brand colors
  'figma-bg-brand': 'var(--figma-color-bg-brand)',
  'figma-bg-brand-hover': 'var(--figma-color-bg-brand-hover)',
  'figma-bg-brand-pressed': 'var(--figma-color-bg-brand-pressed)',
  'figma-bg-brand-secondary': 'var(--figma-color-bg-brand-secondary)',
  'figma-bg-brand-tertiary': 'var(--figma-color-bg-brand-tertiary)',
  
  // Component colors
  'figma-bg-component': 'var(--figma-color-bg-component)',
  'figma-bg-component-hover': 'var(--figma-color-bg-component-hover)',
  'figma-bg-component-pressed': 'var(--figma-color-bg-component-pressed)',
  'figma-bg-component-secondary': 'var(--figma-color-bg-component-secondary)',
  'figma-bg-component-tertiary': 'var(--figma-color-bg-component-tertiary)',
  
  // Status colors
  'figma-bg-success': 'var(--figma-color-bg-success)',
  'figma-bg-success-hover': 'var(--figma-color-bg-success-hover)',
  'figma-bg-success-pressed': 'var(--figma-color-bg-success-pressed)',
  'figma-bg-success-secondary': 'var(--figma-color-bg-success-secondary)',
  'figma-bg-success-tertiary': 'var(--figma-color-bg-success-tertiary)',
  
  'figma-bg-warning': 'var(--figma-color-bg-warning)',
  'figma-bg-warning-hover': 'var(--figma-color-bg-warning-hover)',
  'figma-bg-warning-pressed': 'var(--figma-color-bg-warning-pressed)',
  'figma-bg-warning-secondary': 'var(--figma-color-bg-warning-secondary)',
  'figma-bg-warning-tertiary': 'var(--figma-color-bg-warning-tertiary)',
  
  'figma-bg-danger': 'var(--figma-color-bg-danger)',
  'figma-bg-danger-hover': 'var(--figma-color-bg-danger-hover)',
  'figma-bg-danger-pressed': 'var(--figma-color-bg-danger-pressed)',
  'figma-bg-danger-secondary': 'var(--figma-color-bg-danger-secondary)',
  'figma-bg-danger-tertiary': 'var(--figma-color-bg-danger-tertiary)',
  
  // Disabled colors
  'figma-bg-disabled': 'var(--figma-color-bg-disabled)',
  'figma-bg-disabled-secondary': 'var(--figma-color-bg-disabled-secondary)',
  
  // Text colors
  'figma-text': 'var(--figma-color-text)',
  'figma-text-secondary': 'var(--figma-color-text-secondary)',
  'figma-text-tertiary': 'var(--figma-color-text-tertiary)',
  'figma-text-disabled': 'var(--figma-color-text-disabled)',
  'figma-text-hover': 'var(--figma-color-text-hover)',
  
  'figma-text-onbrand': 'var(--figma-color-text-onbrand)',
  'figma-text-onbrand-secondary': 'var(--figma-color-text-onbrand-secondary)',
  'figma-text-onbrand-tertiary': 'var(--figma-color-text-onbrand-tertiary)',
  
  'figma-text-oncomponent': 'var(--figma-color-text-oncomponent)',
  'figma-text-oncomponent-secondary': 'var(--figma-color-text-oncomponent-secondary)',
  'figma-text-oncomponent-tertiary': 'var(--figma-color-text-oncomponent-tertiary)',
  
  'figma-text-onselected': 'var(--figma-color-text-onselected)',
  'figma-text-onselected-secondary': 'var(--figma-color-text-onselected-secondary)',
  'figma-text-onselected-tertiary': 'var(--figma-color-text-onselected-tertiary)',
  'figma-text-onselected-strong': 'var(--figma-color-text-onselected-strong)',
  
  'figma-text-onsuccess': 'var(--figma-color-text-onsuccess)',
  'figma-text-onsuccess-secondary': 'var(--figma-color-text-onsuccess-secondary)',
  'figma-text-onsuccess-tertiary': 'var(--figma-color-text-onsuccess-tertiary)',
  
  'figma-text-onwarning': 'var(--figma-color-text-onwarning)',
  'figma-text-onwarning-secondary': 'var(--figma-color-text-onwarning-secondary)',
  'figma-text-onwarning-tertiary': 'var(--figma-color-text-onwarning-tertiary)',
  
  'figma-text-ondanger': 'var(--figma-color-text-ondanger)',
  'figma-text-ondanger-secondary': 'var(--figma-color-text-ondanger-secondary)',
  'figma-text-ondanger-tertiary': 'var(--figma-color-text-ondanger-tertiary)',
  
  'figma-text-brand': 'var(--figma-color-text-brand)',
  'figma-text-brand-secondary': 'var(--figma-color-text-brand-secondary)',
  'figma-text-brand-tertiary': 'var(--figma-color-text-brand-tertiary)',
  
  'figma-text-component': 'var(--figma-color-text-component)',
  'figma-text-component-pressed': 'var(--figma-color-text-component-pressed)',
  'figma-text-component-secondary': 'var(--figma-color-text-component-secondary)',
  'figma-text-component-tertiary': 'var(--figma-color-text-component-tertiary)',
  
  'figma-text-success': 'var(--figma-color-text-success)',
  'figma-text-warning': 'var(--figma-color-text-warning)',
  'figma-text-danger': 'var(--figma-color-text-danger)',
  'figma-text-selected': 'var(--figma-color-text-selected)',
  
  // Border colors
  'figma-border': 'var(--figma-color-border)',
  'figma-border-strong': 'var(--figma-color-border-strong)',
  'figma-border-disabled': 'var(--figma-color-border-disabled)',
  'figma-border-disabled-strong': 'var(--figma-color-border-disabled-strong)',
  
  'figma-border-brand': 'var(--figma-color-border-brand)',
  'figma-border-brand-strong': 'var(--figma-color-border-brand-strong)',
  
  'figma-border-component': 'var(--figma-color-border-component)',
  'figma-border-component-hover': 'var(--figma-color-border-component-hover)',
  'figma-border-component-strong': 'var(--figma-color-border-component-strong)',
  
  'figma-border-selected': 'var(--figma-color-border-selected)',
  'figma-border-selected-strong': 'var(--figma-color-border-selected-strong)',
  
  'figma-border-onbrand': 'var(--figma-color-border-onbrand)',
  'figma-border-onbrand-strong': 'var(--figma-color-border-onbrand-strong)',
  
  'figma-border-oncomponent': 'var(--figma-color-border-oncomponent)',
  'figma-border-oncomponent-strong': 'var(--figma-color-border-oncomponent-strong)',
  
  'figma-border-onselected': 'var(--figma-color-border-onselected)',
  'figma-border-onselected-strong': 'var(--figma-color-border-onselected-strong)',
  
  'figma-border-onsuccess': 'var(--figma-color-border-onsuccess)',
  'figma-border-onsuccess-strong': 'var(--figma-color-border-onsuccess-strong)',
  
  'figma-border-onwarning': 'var(--figma-color-border-onwarning)',
  'figma-border-onwarning-strong': 'var(--figma-color-border-onwarning-strong)',
  
  'figma-border-ondanger': 'var(--figma-color-border-ondanger)',
  'figma-border-ondanger-strong': 'var(--figma-color-border-ondanger-strong)',
  
  'figma-border-success': 'var(--figma-color-border-success)',
  'figma-border-success-strong': 'var(--figma-color-border-success-strong)',
  
  'figma-border-warning': 'var(--figma-color-border-warning)',
  'figma-border-warning-strong': 'var(--figma-color-border-warning-strong)',
  
  'figma-border-danger': 'var(--figma-color-border-danger)',
  'figma-border-danger-strong': 'var(--figma-color-border-danger-strong)',
  
  // Icon colors
  'figma-icon': 'var(--figma-color-icon)',
  'figma-icon-secondary': 'var(--figma-color-icon-secondary)',
  'figma-icon-secondary-hover': 'var(--figma-color-icon-secondary-hover)',
  'figma-icon-tertiary': 'var(--figma-color-icon-tertiary)',
  'figma-icon-tertiary-hover': 'var(--figma-color-icon-tertiary-hover)',
  'figma-icon-disabled': 'var(--figma-color-icon-disabled)',
  'figma-icon-hover': 'var(--figma-color-icon-hover)',
  'figma-icon-pressed': 'var(--figma-color-icon-pressed)',
  'figma-icon-selected': 'var(--figma-color-icon-selected)',
  'figma-icon-selected-secondary': 'var(--figma-color-icon-selected-secondary)',
  'figma-icon-selected-tertiary': 'var(--figma-color-icon-selected-tertiary)',
  
  'figma-icon-onbrand': 'var(--figma-color-icon-onbrand)',
  'figma-icon-onbrand-secondary': 'var(--figma-color-icon-onbrand-secondary)',
  'figma-icon-onbrand-tertiary': 'var(--figma-color-icon-onbrand-tertiary)',
  
  'figma-icon-oncomponent': 'var(--figma-color-icon-oncomponent)',
  'figma-icon-oncomponent-secondary': 'var(--figma-color-icon-oncomponent-secondary)',
  'figma-icon-oncomponent-tertiary': 'var(--figma-color-icon-oncomponent-tertiary)',
  
  'figma-icon-onselected': 'var(--figma-color-icon-onselected)',
  'figma-icon-onselected-secondary': 'var(--figma-color-icon-onselected-secondary)',
  'figma-icon-onselected-strong': 'var(--figma-color-icon-onselected-strong)',
  'figma-icon-onselected-tertiary': 'var(--figma-color-icon-onselected-tertiary)',
  
  'figma-icon-onsuccess': 'var(--figma-color-icon-onsuccess)',
  'figma-icon-onsuccess-secondary': 'var(--figma-color-icon-onsuccess-secondary)',
  'figma-icon-onsuccess-tertiary': 'var(--figma-color-icon-onsuccess-tertiary)',
  
  'figma-icon-onwarning': 'var(--figma-color-icon-onwarning)',
  'figma-icon-onwarning-secondary': 'var(--figma-color-icon-onwarning-secondary)',
  'figma-icon-onwarning-tertiary': 'var(--figma-color-icon-onwarning-tertiary)',
  
  'figma-icon-ondanger': 'var(--figma-color-icon-ondanger)',
  'figma-icon-ondanger-secondary': 'var(--figma-color-icon-ondanger-secondary)',
  'figma-icon-ondanger-tertiary': 'var(--figma-color-icon-ondanger-tertiary)',
  
  'figma-icon-ondisabled': 'var(--figma-color-icon-ondisabled)',
  'figma-icon-oninverse': 'var(--figma-color-icon-oninverse)',
  
  'figma-icon-brand': 'var(--figma-color-icon-brand)',
  'figma-icon-brand-pressed': 'var(--figma-color-icon-brand-pressed)',
  'figma-icon-brand-secondary': 'var(--figma-color-icon-brand-secondary)',
  'figma-icon-brand-tertiary': 'var(--figma-color-icon-brand-tertiary)',
  
  'figma-icon-component': 'var(--figma-color-icon-component)',
  'figma-icon-component-pressed': 'var(--figma-color-icon-component-pressed)',
  'figma-icon-component-secondary': 'var(--figma-color-icon-component-secondary)',
  'figma-icon-component-tertiary': 'var(--figma-color-icon-component-tertiary)',
  
  'figma-icon-success': 'var(--figma-color-icon-success)',
  'figma-icon-success-pressed': 'var(--figma-color-icon-success-pressed)',
  'figma-icon-success-secondary': 'var(--figma-color-icon-success-secondary)',
  'figma-icon-success-tertiary': 'var(--figma-color-icon-success-tertiary)',
  
  'figma-icon-warning': 'var(--figma-color-icon-warning)',
  'figma-icon-warning-pressed': 'var(--figma-color-icon-warning-pressed)',
  'figma-icon-warning-secondary': 'var(--figma-color-icon-warning-secondary)',
  'figma-icon-warning-tertiary': 'var(--figma-color-icon-warning-tertiary)',
  
  'figma-icon-danger': 'var(--figma-color-icon-danger)',
  'figma-icon-danger-hover': 'var(--figma-color-icon-danger-hover)',
  'figma-icon-danger-pressed': 'var(--figma-color-icon-danger-pressed)',
  'figma-icon-danger-secondary': 'var(--figma-color-icon-danger-secondary)',
  'figma-icon-danger-secondary-hover': 'var(--figma-color-icon-danger-secondary-hover)',
  'figma-icon-danger-tertiary': 'var(--figma-color-icon-danger-tertiary)',
},
        fontFamily:{
          sans: ["Inter", 'Helvetica', 'Arial', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideInBottom: {
          '0%': { transform: 'translateY(100%)', opacity: '0.8' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideOutBottom: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0.8' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.15s ease forwards',
        'fade-out': 'fadeOut 0.15s ease forwards',
        'slide-in-bottom': 'slideInBottom 0.15s ease-in-out forwards',
        'slide-out-bottom': 'slideOutBottom 0.15s ease-in-out forwards',
      },
      },
    },
    plugins: [],
  }