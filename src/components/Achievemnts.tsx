import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Link,
  Grid,
  Chip,
  Divider,
  Button,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";

// Define the structure of an achievement
interface Achievement {
  link: string;
  text: string;
  org: string;
  details: string[];
}

// Data for achievements
const data: Achievement[] = [
  {
    link: "https://devpost.com/samuelmaina/challenges",
    text: "Luna Hacks Hackathon Winner",
    org: "Google Developers Student Club, GitHub and Microsoft",
    details: [
      "Emerged top at the expert category in the Luna Fest Hackathon held by GDSC Moi University in conjunction with Microsoft and Github.",
      "Won <strong>$1200</strong> worth of prices.",
      "Hackathon involved use of <strong>GitHub workflows</strong> to automate <strong>Azure</strong> operations such as app deployment and teardown.",
    ],
  },
  {
    link: "https://devpost.com/samuelmaina/challenges",
    text: "MLH Orientation Hackathon Winner",
    org: "Major League Hacking",
    details: [
      "Teamed up with an Singaporean Software  and Indian SWE and created an application for Minting NFTs on <strong>Solana</strong> network.",
      "Used <strong>node.js</strong>, <strong>Next.js</strong>, and <strong>Smart Contracts</strong>.",
      "Won a mechanical keyboard worth <strong>$150</strong>.",
    ],
  },
  {
    link: "https://www.hackerrank.com/certificates/d5328d82222b",
    text: "Intermediate JavaScript",
    org: "Hacker Rank",
    details: [
      "Certificate covers and tests on topics like <strong>Design Patterns</strong>, <strong>Memory management</strong>, and <strong>concurrency model</strong>.",
      "Also includes <strong>event loops</strong> and other advanced JavaScript concepts.",
    ],
  },
  {
    link: "https://www.ratatype.com/u3056112/certificate-list/en_new/",
    text: "Fast Touch Typing",
    org: "RataType",
    details: [
      "A certification for reaching a typing speed of <strong>59 Words Per Minute</strong>.",
      "The test involved <strong>250 words</strong> consisting of words, numbers, and punctuation.",
    ],
  },
];

// Helper component to render details as bullet points
const AchievementDetails: React.FC<{ details: string[] }> = ({ details }) => {
  return (
    <ul className="m-0 list-none p-0 text-left">
      {details.map((bullet, index) => (
        <li
          key={index}
          className="relative mb-2 pl-6 last:mb-0 before:absolute before:left-0 before:text-[1.2rem] before:text-[#007bff] before:content-['•']"
        >
          <span
            className="block text-[1.05rem] leading-[1.6] [&_strong]:font-semibold [&_strong]:text-[#1976d2]"
            dangerouslySetInnerHTML={{ __html: bullet }}
          />
        </li>
      ))}
    </ul>
  );
};

// Main Achievements component
const Achievements: React.FC = () => {
  useTheme();

  return (
    <div
      className="achievements-container mx-auto flex w-full flex-col items-center px-5 py-10 text-center"
      id="achievements"
    >
      <div className="w-full max-w-[1120px]">
        <h1 className="mb-8 text-[2.5rem] font-extrabold text-text-strong">
          Achievements And Certifications
        </h1>
        <Grid container spacing={3}>
          {data.map((achievement, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <motion.div
                className="h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="achievement-card h-full rounded-lg border border-border bg-surface shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <CardContent>
                    <Typography
                      variant="h6"
                      className="achievement-text font-bold"
                    >
                      <Link
                        href={achievement.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="hover"
                        color="primary"
                      >
                        {achievement.text}
                      </Link>
                    </Typography>
                    <Chip
                      label={achievement.org}
                      variant="outlined"
                      size="medium"
                      className="org-chip my-2 border-[#1976d2] text-[#1976d2]"
                    />
                    <Divider className="divider my-4 bg-[#ddd]" />
                    <AchievementDetails details={achievement.details} />
                    <Button
                      variant="contained"
                      color="primary"
                      fullWidth
                      className="submit-button mt-4"
                      href={achievement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verify
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </div>
    </div>
  );
};

export default Achievements;
