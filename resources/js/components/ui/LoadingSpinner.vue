<template>
  <div :class="containerClasses">
    <svg
      :class="spinnerClasses"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      ></circle>
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
    <span v-if="text" :class="textClasses">{{ text }}</span>
  </div>
</template>

<script>
export default {
  name: 'LoadingSpinner',
  props: {
    size: {
      type: String,
      default: 'md',
      validator: (value) => ['xs', 'sm', 'md', 'lg', 'xl'].includes(value),
    },
    color: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary', 'white', 'gray'].includes(value),
    },
    text: {
      type: String,
      default: '',
    },
    center: {
      type: Boolean,
      default: false,
    },
    fullScreen: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    containerClasses() {
      const classes = ['inline-flex items-center gap-3'];
      
      if (this.center) {
        classes.push('justify-center');
      }
      
      if (this.fullScreen) {
        classes.push('fixed inset-0 bg-white bg-opacity-75 z-50 flex-col');
      }
      
      return classes.join(' ');
    },
    spinnerClasses() {
      const classes = ['animate-spin'];
      
      // Size variants
      const sizeClasses = {
        xs: 'w-4 h-4',
        sm: 'w-5 h-5',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16',
      };
      classes.push(sizeClasses[this.size]);
      
      // Color variants
      const colorClasses = {
        primary: 'text-indigo-600',
        secondary: 'text-gray-600',
        white: 'text-white',
        gray: 'text-gray-400',
      };
      classes.push(colorClasses[this.color]);
      
      return classes.join(' ');
    },
    textClasses() {
      const classes = ['font-medium'];
      
      // Color variants for text
      const colorClasses = {
        primary: 'text-indigo-600',
        secondary: 'text-gray-600',
        white: 'text-white',
        gray: 'text-gray-500',
      };
      classes.push(colorClasses[this.color]);
      
      return classes.join(' ');
    },
  },
};
</script>

<style scoped>
@keyframes spin {
  to { transform: rotate(360deg); }
}
.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
