import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        pomodoro: '#ff5f5f',
        shortBreak: '#4caf50',
        longBreak: '#2196f3',
        darkBg: '#0f172a'
      }
    },
  },
  plugins: [],
};

export default config;