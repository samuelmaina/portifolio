import React, { useEffect, useState } from "react";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import LightModeIcon from "@mui/icons-material/LightMode";
import List from "@mui/material/List";
import ListIcon from "@mui/icons-material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";

const drawerWidth = 260;
const navItems = [
  ["Experience", "history"],
  ["Education", "education"],
  ["Projects", "projects"],
  ["Contact", "contact"],
];

function Navigation({ parentToChild, modeChange }: any) {
  const { mode } = parentToChild;
  const isDark = mode === "dark";

  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById("navigation");
      if (navbar) {
        setScrolled(window.scrollY > navbar.clientHeight);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (section: string) => {
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const drawer = (
    <div
      className="flex h-full flex-col text-text"
      onClick={handleDrawerToggle}
    >
      <p className="m-0 flex items-center justify-center gap-1.5 pb-3 pt-4 font-bold text-text-strong">
        <ListIcon />
        Menu
      </p>
      <Divider sx={{ borderColor: "var(--border)" }} />
      <List>
        {navItems.map((item) => (
          <ListItem key={item[0]} disablePadding>
            <ListItemButton
              sx={{
                textAlign: "center",
                py: 1.5,
                px: 2,
                "&:hover": { backgroundColor: "var(--accent-soft)" },
              }}
              onClick={() => scrollToSection(item[1])}
            >
              <ListItemText
                primary={item[0]}
                primaryTypographyProps={{
                  sx: { color: "var(--text)", fontWeight: 600 },
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <>
      <header
        id="navigation"
        className={`fixed left-0 right-0 top-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? "border-border bg-nav-bg backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex min-h-[60px] w-full max-w-[1120px] items-center justify-between gap-4 px-4 md:min-h-[68px] md:px-5">
          <a
            className="inline-flex items-center gap-2.5 font-bold tracking-[-0.01em] text-text-strong"
            href="#top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent text-[0.85rem] font-extrabold tracking-[0.02em] text-on-accent">
              SM
            </span>
            <span className="hidden text-[0.98rem] font-bold text-text-strong sm:inline">
              Samuel Maina
            </span>
          </a>

          <div className="flex items-center gap-1.5">
            <div className="mr-2 hidden items-center gap-0.5 sm:flex">
              {navItems.map((item) => (
                <button
                  key={item[0]}
                  type="button"
                  className="rounded-full px-3.5 py-1.5 text-[0.95rem] font-medium text-text transition hover:bg-accent-soft hover:text-accent-text"
                  onClick={() => scrollToSection(item[1])}
                >
                  {item[0]}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border text-text transition hover:border-accent hover:bg-accent-soft hover:text-accent-text"
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => modeChange()}
            >
              {isDark ? <LightModeIcon /> : <DarkModeIcon />}
            </button>

            <button
              type="button"
              aria-label="open drawer"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-text sm:hidden"
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <nav>
        <Drawer
          variant="temporary"
          anchor="right"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              background: "var(--surface)",
              color: "var(--text)",
              borderLeft: "1px solid var(--border)",
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </>
  );
}

export default Navigation;
