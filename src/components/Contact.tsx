import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import SendIcon from "@mui/icons-material/Send";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import MessageIcon from "@mui/icons-material/Message";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LeetCodeIcon from "./LeetCodeIcon";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import { profile } from "../constants/constants";

const fieldSx = {
  "& .MuiInputAdornment-root svg": { color: "var(--text-muted)" },
  "& .MuiInputLabel-root": { color: "var(--text-muted)" },
  "& .MuiInputLabel-root.Mui-focused": { color: "var(--accent-text)" },
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    backgroundColor: "var(--bg-soft)",
    color: "var(--text)",
    "& input, & textarea": { color: "var(--text)" },
    "& input::placeholder, & textarea::placeholder": {
      color: "var(--text-muted)",
      opacity: 0.8,
    },
    "& fieldset": { borderColor: "var(--border-strong) !important" },
    "&:hover fieldset": {
      borderColor: "var(--text-muted) !important",
    },
    "&.Mui-focused fieldset": {
      borderColor: "var(--accent) !important",
      borderWidth: "2px",
    },
  },
  "& .MuiFormHelperText-root": { color: "var(--text-muted)" },
  "& .MuiFormHelperText-root.Mui-error": { color: "var(--danger)" },
};

const socialLinkClass =
  "flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border-strong bg-surface text-text-muted transition duration-200 hover:border-accent hover:bg-accent-soft hover:text-accent-text [&_svg]:text-inherit";

function Contact() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [phoneError, setPhoneError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const [isFeedbackPositive, setIsFeedbackPositive] = useState<boolean | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>("Send Message");
  const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);

  const form = useRef<HTMLFormElement>(null);

  const validateEmail = (value: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value.trim());
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    const isNameValid = trimmedName.length >= 2 && trimmedName.length <= 50;
    const isEmailValid = validateEmail(email);
    const isPhoneValid = !phone || phone.replace(/\D/g, "").length >= 7;
    const isMessageValid =
      trimmedMessage.length >= 10 && trimmedMessage.length <= 1000;

    setNameError(!isNameValid);
    setEmailError(!isEmailValid);
    setPhoneError(!isPhoneValid);
    setMessageError(!isMessageValid);

    if (isNameValid && isEmailValid && isPhoneValid && isMessageValid) {
      setIsSubmitting(true);
      setButtonText("Sending...");

      const templateParams = {
        name: trimmedName,
        email: email.trim(),
        phone,
        message: trimmedMessage,
      };

      emailjs
        .send(
          process.env.REACT_APP_EMAILJS_SERVICE_ID || "",
          process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "",
          templateParams,
          process.env.REACT_APP_EMAILJS_PUBLIC_KEY || ""
        )
        .then(
          () => {
            setIsFeedbackPositive(true);
            setIsSubmitting(false);
            setButtonText("Send Message");
            setOpenSnackbar(true);
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
          },
          (error: any) => {
            console.error("EmailJS send failed:", error);
            setIsFeedbackPositive(false);
            setIsSubmitting(false);
            setButtonText("Send Message");
            setOpenSnackbar(true);
          }
        );
    }
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  return (
    <section id="contact" className="section w-full px-5 py-14 text-center md:py-24">
      <div className="contact-header mx-auto mb-10 max-w-[680px]">
        <span className="section-eyebrow mb-3 inline-block text-[0.78rem] font-bold uppercase tracking-[0.14em] text-accent-text">
          Let's talk
        </span>
        <h1 className="m-0 mb-2 text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-text-strong">
          Contact Me
        </h1>
        <p className="contact-subtitle m-0 text-[1rem] leading-[1.6] text-text-muted">
          Have a project or engineering role in mind? Feel free to reach out.
        </p>
      </div>

      <div className="items-container mx-auto max-w-[1000px] overflow-hidden rounded-lg border border-border bg-surface text-left shadow-md">
        <div className="contact-grid grid grid-cols-1 min-[820px]:grid-cols-[0.9fr_1.4fr]">
          <aside className="contact-info-panel flex flex-col justify-between gap-5 border-b border-border bg-bg-soft px-5 py-6 min-[640px]:px-8 min-[640px]:py-9 min-[820px]:border-b-0 min-[820px]:border-r min-[820px]:border-border">
            <div className="info-top">
              <h2 className="m-0 mb-2.5 text-[1.35rem] font-bold text-text-strong">
                Get in Touch
              </h2>
              <p className="panel-copy m-0 mb-7 text-[0.95rem] leading-[1.65] text-text-muted">
                You can reach me directly via email or phone, or send a message
                using the form.
              </p>

              <div className="contact-methods flex flex-col gap-4">
                <a
                  className="contact-method flex items-center gap-3 text-[0.95rem] text-text no-underline [overflow-wrap:anywhere] hover:text-accent-text [&_svg]:shrink-0 [&_svg]:text-text-muted hover:[&_svg]:text-accent"
                  href={`mailto:${profile.email}`}
                >
                  <EmailIcon fontSize="small" />
                  <span>{profile.email}</span>
                </a>

                <a
                  className="contact-method flex items-center gap-3 text-[0.95rem] text-text no-underline [overflow-wrap:anywhere] hover:text-accent-text [&_svg]:shrink-0 [&_svg]:text-text-muted hover:[&_svg]:text-accent"
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                >
                  <PhoneIcon fontSize="small" />
                  <span>{profile.phone}</span>
                </a>

                <div className="contact-method flex items-center gap-3 text-[0.95rem] text-text no-underline [overflow-wrap:anywhere] [&_svg]:shrink-0 [&_svg]:text-text-muted">
                  <LocationOnIcon fontSize="small" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-socials flex gap-3">
              <a
                className={socialLinkClass}
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon fontSize="small" />
              </a>
              <a
                className={socialLinkClass}
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon fontSize="small" />
              </a>
              <a
                className={socialLinkClass}
                href={profile.links.leetcode}
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode"
                title="LeetCode"
              >
                <LeetCodeIcon fontSize="small" />
              </a>
            </div>
          </aside>

          <div className="contact-form-panel px-5 py-7 min-[640px]:px-8 min-[640px]:py-9">
            <Box
              ref={form}
              component="form"
              noValidate
              autoComplete="off"
              className="contact-form flex flex-col gap-5"
              onSubmit={sendEmail}
            >
              <div className="form-flex grid grid-cols-1 gap-5 min-[640px]:grid-cols-2">
                <TextField
                  required
                  id="contact-name"
                  label="Your Name"
                  placeholder="Samuel Maina"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setNameError(false);
                  }}
                  error={nameError}
                  helperText={
                    nameError
                      ? "Name must be between 2 and 50 characters"
                      : ""
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                  fullWidth
                />

                <TextField
                  required
                  id="contact-email"
                  type="email"
                  label="Email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError(false);
                  }}
                  error={emailError}
                  helperText={
                    emailError ? "Please enter a valid email address" : ""
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                  fullWidth
                />
              </div>

              <div className="phone-field-wrapper flex flex-col gap-1.5">
                <label
                  className="phone-label text-[0.85rem] font-medium text-text-muted"
                  htmlFor="contact-phone"
                >
                  Phone Number (Optional)
                </label>
                <PhoneInput
                  id="contact-phone"
                  international
                  defaultCountry="KE"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(value: any) => {
                    setPhone(value || "");
                    setPhoneError(false);
                  }}
                  className={`phone-input box-border w-full rounded-[10px] border bg-bg-soft px-3.5 py-2.5 text-base transition-colors focus-within:border-accent [&_.PhoneInputCountry]:text-text-muted [&_.PhoneInputCountrySelect]:bg-surface [&_.PhoneInputCountrySelect]:text-text [&_input]:w-full [&_input]:border-none [&_input]:bg-transparent [&_input]:text-base [&_input]:text-text [&_input]:outline-none [&_input::placeholder]:text-text-muted [&_input::placeholder]:opacity-80 ${
                    phoneError ? "border-danger" : "border-border-strong"
                  }`}
                />
                {phoneError && (
                  <span className="phone-error-text ml-1 text-xs text-danger">
                    Please enter a valid phone number
                  </span>
                )}
              </div>

              <TextField
                required
                id="contact-message"
                label="Message"
                placeholder="Write your message here..."
                multiline
                rows={5}
                className="body-form"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setMessageError(false);
                }}
                error={messageError}
                helperText={
                  messageError
                    ? "Message must be between 10 and 1000 characters"
                    : ""
                }
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{ alignSelf: "flex-start", mt: 1.5 }}
                    >
                      <MessageIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
                sx={fieldSx}
                fullWidth
              />

              <Button
                variant="contained"
                endIcon={<SendIcon />}
                type="submit"
                disabled={isSubmitting}
                className="submit-button"
                sx={{
                  alignSelf: { xs: "stretch", sm: "flex-start" },
                  px: "1.6rem",
                  py: "0.75rem",
                  borderRadius: "10px",
                  backgroundColor: "var(--accent)",
                  color: "var(--on-accent) !important",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  textTransform: "none",
                  boxShadow: "none",
                  justifyContent: "center",
                  transition: "background-color 0.2s ease, transform 0.2s ease",
                  "& .MuiSvgIcon-root": { color: "var(--on-accent)" },
                  "&:hover": {
                    backgroundColor: "var(--accent-strong)",
                    transform: "translateY(-2px)",
                    boxShadow: "none",
                  },
                  "&:disabled": { opacity: 0.65 },
                }}
              >
                {buttonText}
              </Button>
            </Box>
          </div>
        </div>
      </div>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={isFeedbackPositive ? "success" : "error"}
        >
          {isFeedbackPositive
            ? "Message received!"
            : "Failed to send message. Please try again."}
        </Alert>
      </Snackbar>
    </section>
  );
}

export default Contact;
