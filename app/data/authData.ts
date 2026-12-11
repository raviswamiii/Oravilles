// Copy for the sign-in / sign-up pages and the "sign in required" prompts.

export type AuthMode = "signin" | "signup";

export const authShowcase = {
  image: {
    src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2400&q=90",
    alt: "Luxury hotel exterior surrounded by beautiful scenery",
  },
  heading: {
    signin: "Every beautiful stay begins with you.",
    signup: "Begin your journey to extraordinary stays.",
  },
};

export const authPageContent = {
  backToHome: "Back to home",
  rightsReserved: "All rights reserved.",

  heading: { signin: "Sign in.", signup: "Join us." },
  description: {
    signin: "Welcome back. Sign in to continue your journey with us.",
    signup: "Create an account and make every stay a little more special.",
  },

  fields: {
    name: { label: "Full Name", placeholder: "Enter your full name" },
    email: { label: "Email Address", placeholder: "you@example.com" },
    secret: {
      label: "Password",
      placeholder: "Enter your password",
      showLabel: "Show password",
      hideLabel: "Hide password",
    },
    confirmSecret: {
      label: "Confirm Password",
      placeholder: "Re-enter your password",
      showLabel: "Show confirm password",
      hideLabel: "Hide confirm password",
    },
  },

  rememberMe: "Remember me",
  forgotLink: "Forgot password?",
  terms: {
    prefix: "I agree to the",
    termsLink: "terms",
    joiner: "and",
    privacyLink: "privacy policy",
  },

  submit: {
    signin: "Sign In",
    signup: "Create Account",
    signinBusy: "Signing in...",
    signupBusy: "Creating account...",
  },

  switchPrompt: {
    signin: "Don't have an account?",
    signup: "Already have an account?",
  },
  switchLink: { signin: "Create Account", signup: "Sign In" },
};

export const authMessages = {
  nameTooShort: "Please enter your full name.",
  invalidEmail: "Please enter a valid email address.",
  secretTooShort: "Your password must be at least 8 characters.",
  secretMismatch: "Your passwords do not match.",
  termsRequired: "Please accept the terms to continue.",
  genericError: "Something went wrong. Please try again.",
  welcomeNew: (firstName: string) =>
    `Welcome, ${firstName}. Your account has been created and you are signed in.`,
  welcomeBack: (firstName: string) =>
    `Welcome back, ${firstName}. You are signed in.`,
};

export const signInPromptContent = {
  title: "Sign in required",
  closeLabel: "Close sign-in message",
  signIn: "Sign in",
  createAccount: "Create account",
  loading: "Loading…",
};
