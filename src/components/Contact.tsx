import React, { useRef, useState } from "react";
import "../assets/styles/Contact.scss";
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
    <section id="contact" className="section">
      <div className="contact-header">
        <span className="section-eyebrow">Let's talk</span>
        <h1>Contact Me</h1>
        <p className="contact-subtitle">
          Have a project or engineering role in mind? Feel free to reach out.
        </p>
      </div>

      <div className="items-container">
        <div className="contact-grid">
          <aside className="contact-info-panel">
            <div className="info-top">
              <h2>Get in Touch</h2>
              <p className="panel-copy">
                You can reach me directly via email or phone, or send a message
                using the form.
              </p>

              <div className="contact-methods">
                <a className="contact-method" href={`mailto:${profile.email}`}>
                  <EmailIcon fontSize="small" />
                  <span>{profile.email}</span>
                </a>

                <a
                  className="contact-method"
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                >
                  <PhoneIcon fontSize="small" />
                  <span>{profile.phone}</span>
                </a>

                <div className="contact-method">
                  <LocationOnIcon fontSize="small" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon fontSize="small" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon fontSize="small" />
              </a>
              <a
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

          <div className="contact-form-panel">
            <Box
              ref={form}
              component="form"
              noValidate
              autoComplete="off"
              className="contact-form"
              onSubmit={sendEmail}
            >
              <div className="form-flex">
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
                  fullWidth
                />
              </div>

              <div className="phone-field-wrapper">
                <label className="phone-label" htmlFor="contact-phone">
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
                  className={`phone-input ${phoneError ? "phone-input--error" : ""}`}
                />
                {phoneError && (
                  <span className="phone-error-text">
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
                fullWidth
              />

              <Button
                variant="contained"
                endIcon={<SendIcon />}
                type="submit"
                disabled={isSubmitting}
                className="submit-button"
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
