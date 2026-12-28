import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Stack,
  Card,
  CardContent,
  Chip,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import ShoppingBasketRoundedIcon from "@mui/icons-material/ShoppingBasketRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import HandshakeRoundedIcon from "@mui/icons-material/HandshakeRounded";
import VolunteerActivismRoundedIcon from "@mui/icons-material/VolunteerActivismRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import logo from "./assets/sahyog-mart-logo.webp";
import heroProduce from "./assets/hero-produce.svg";
import generalStoreImage from "./assets/general-store.svg";
import groceryStoreImage from "./assets/grocery-store.svg";
import freshVegetablesImage from "./assets/fresh-vegetables.svg";
import freshFruitsImage from "./assets/fresh-fruits.svg";

const PHONE = "8676010648";
const WHATSAPP = "918676010648";
const EMAIL = "rajgeerpaswan123@gmail.com";
const AREA = "बहादुरपुर प्रखंड, दरभंगा, बिहार";
const waLink = (message = "नमस्ते Sahyog Mart, मुझे जानकारी चाहिए।") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const navItems = [
  ["होम", "#home"],
  ["हमारी सेवाएँ", "#services"],
  ["दुकानदार जुड़ें", "#partners"],
  ["सामाजिक सहयोग", "#social"],
  ["संपर्क", "#contact"],
];
const services = [
  {
    icon: <ShoppingBasketRoundedIcon />,
    title: "Sahyog Shopping",
    desc: "किराना, रोजमर्रा का सामान, फल और ताज़ी सब्जियों के लिए स्थानीय दुकानों से जुड़ें।",
    color: "mint",
    tag: "स्थानीय खरीदारी",
  },
  {
    icon: <StorefrontRoundedIcon />,
    title: "Sahyog Business",
    desc: "स्थानीय दुकानदारों को डिजिटल पहचान, नए ग्राहक और अपने कारोबार को बढ़ाने का अवसर।",
    color: "peach",
    tag: "दुकानदार साझेदारी",
  },
  {
    icon: <VolunteerActivismRoundedIcon />,
    title: "Sahyog Social Help",
    desc: "जरूरतमंद परिवारों तक सहयोग पहुँचाने की एक जिम्मेदार और पारदर्शी पहल।",
    color: "blue",
    tag: "समाज के लिए",
  },
  {
    icon: <GroupsRoundedIcon />,
    title: "Sahyog Seva Dal",
    desc: "अपने क्षेत्र में सकारात्मक बदलाव लाने के लिए स्वयंसेवक के रूप में जुड़ें।",
    color: "lavender",
    tag: "स्वयंसेवा",
  },
];

function SectionTitle({ eyebrow, title, text, center = false }) {
  return (
    <Box className={`section-title ${center ? "center" : ""}`}>
      <Typography className="eyebrow">{eyebrow}</Typography>
      <Typography variant="h3" component="h2">
        {title}
      </Typography>
      {text && <Typography className="section-copy">{text}</Typography>}
    </Box>
  );
}

function App() {
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    village: "",
    role: "दुकानदार",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const submitJoin = (e) => {
    e.preventDefault();
    const msg = `नमस्ते Sahyog Mart! मैं जुड़ना चाहता/चाहती हूँ।\nनाम: ${form.name}\nमोबाइल: ${form.phone}\nगाँव/क्षेत्र: ${form.village}\nमैं: ${form.role}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setToast(true);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        className={`topbar ${scrolled ? "topbar-scrolled" : ""}`}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters className="toolbar">
            <a href="#home" className="brand">
              <img src={logo} alt="Sahyog Mart logo" />
              <span>
                <b>Sahyog Mart</b>
                <small>साथ मिलकर, आगे बढ़ें!</small>
              </span>
            </a>
            <Stack
              sx={{ display: { xs: "none", md: "flex" } }}
              direction="row"
              spacing={0.5}
              className="desktop-nav"
            >
              {navItems.map(([label, href]) => (
                <Button key={href} href={href} color="inherit">
                  {label}
                </Button>
              ))}
            </Stack>
            <Button
              className="header-cta"
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              href={waLink("नमस्ते, Sahyog Mart से जुड़ना चाहता/चाहती हूँ।")}
              target="_blank"
            >
              हमसे जुड़ें
            </Button>
            <IconButton
              className="mobile-menu"
              onClick={() => setDrawer(true)}
              aria-label="मेन्यू खोलें"
            >
              <MenuRoundedIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)}>
        <Box sx={{ width: 280, p: 2 }}>
          <Typography
            variant="h6"
            color="primary"
            fontWeight={800}
            sx={{ mb: 2 }}
          >
            Sahyog Mart
          </Typography>
          {navItems.map(([label, href]) => (
            <ListItemButton
              key={href}
              component="a"
              href={href}
              onClick={() => setDrawer(false)}
            >
              <ListItemText primary={label} />
            </ListItemButton>
          ))}
          <Button
            fullWidth
            variant="contained"
            href={waLink()}
            target="_blank"
            sx={{ mt: 2 }}
          >
            WhatsApp करें
          </Button>
        </Box>
      </Drawer>

      <main>
        <section id="home" className="hero-wrap">
          <Container maxWidth="lg">
            <Grid
              container
              spacing={4}
              alignItems="center"
              className="hero-grid"
            >
              <Grid item xs={12} md={6}>
                <Box className="hero-content reveal">
                  <Chip
                    icon={<CheckCircleOutlineRoundedIcon />}
                    label="आपका अपना स्थानीय सहयोग मंच"
                    className="hero-chip"
                  />
                  <Typography className="hero-title" component="h1">
                    हर जरूरत का साथी,
                    <br />
                    <span>Sahyog Mart!</span>
                  </Typography>
                  <Typography className="hero-desc">
                    स्थानीय दुकानों से जुड़ें, रोजमर्रा का सामान पाएँ और अपने
                    क्षेत्र के व्यापार व समाज को मिलकर आगे बढ़ाएँ।
                  </Typography>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    className="hero-actions"
                  >
                    <Button
                      variant="contained"
                      size="large"
                      href="#stores"
                      endIcon={<ArrowForwardRoundedIcon />}
                    >
                      स्टोर देखें
                    </Button>
                    <Button variant="outlined" size="large" href="#partners">
                      दुकानदार जुड़ें
                    </Button>
                  </Stack>
                  <Stack direction="row" spacing={2} className="hero-points">
                    <span>
                      <CheckCircleOutlineRoundedIcon /> स्थानीय दुकानें
                    </span>
                    <span>
                      <CheckCircleOutlineRoundedIcon /> सामाजिक सहयोग
                    </span>
                  </Stack>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box className="hero-visual reveal">
                  <div className="hero-orbit orbit-one" />
                  <div className="hero-orbit orbit-two" />
                  <img
                    className="hero-produce"
                    src={heroProduce}
                    alt="ताज़े फल और सब्जियाँ"
                    fetchPriority="high"
                  />
                  <Box className="floating-note note-top">
                    <span className="note-icon green">
                      <ShoppingBasketRoundedIcon />
                    </span>
                    <span>
                      <b>रोजमर्रा की जरूरतें</b>
                      <small>आपके आसपास की दुकानें</small>
                    </span>
                  </Box>
                  <Box className="floating-note note-bottom">
                    <span className="note-icon orange">
                      <HandshakeRoundedIcon />
                    </span>
                    <span>
                      <b>स्थानीय व्यापार को सहयोग</b>
                      <small>साथ मिलकर आगे बढ़ें</small>
                    </span>
                  </Box>
                  <Box className="hero-logo-tag">
                    <img src={logo} alt="Sahyog Mart" />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        <section className="trust-strip">
          <Container maxWidth="lg">
            <Grid container spacing={2}>
              {[
                ["storefront", "स्थानीय दुकानदार"],
                ["eco", "ताज़ा फल-सब्जियाँ"],
                ["handshake", "मिलकर सहयोग"],
                ["favorite", "समाज की मदद"],
              ].map(([ico, label], i) => (
                <Grid item xs={6} md={3} key={label}>
                  <div className="trust-item">
                    <span className={`trust-icon trust-${i}`}>
                      {ico === "storefront" ? (
                        <StorefrontRoundedIcon />
                      ) : ico === "eco" ? (
                        <ShoppingBasketRoundedIcon />
                      ) : ico === "handshake" ? (
                        <HandshakeRoundedIcon />
                      ) : (
                        <VolunteerActivismRoundedIcon />
                      )}
                    </span>
                    <b>{label}</b>
                  </div>
                </Grid>
              ))}
            </Grid>
          </Container>
        </section>

        <section id="stores" className="section stores-section">
          <Container maxWidth="lg">
            <SectionTitle
              eyebrow="अपने आसपास खरीदारी"
              title="आपकी जरूरत के, आपके अपने स्टोर"
              text="स्थानीय दुकानों को डिजिटल मंच से जोड़ने की हमारी छोटी-सी पहल।"
              center
            />
            <Grid container spacing={3} className="store-grid">
              <Grid item xs={12} md={6}>
                <Card className="store-card reveal">
                  <div className="store-image-wrap">
                    <img
                      src={generalStoreImage}
                      alt="General store की दुकान"
                      loading="lazy"
                    />
                    <Chip label="रोजमर्रा की जरूरतें" />
                  </div>
                  <CardContent>
                    <Typography variant="h5">General Store</Typography>
                    <Typography>
                      साबुन, बिस्कुट, पेय पदार्थ, घरेलू सामान और रोज इस्तेमाल की
                      चीजें।
                    </Typography>
                    <Button
                      href={waLink(
                        "मुझे General Store के बारे में जानकारी चाहिए।",
                      )}
                      target="_blank"
                      endIcon={<ArrowForwardRoundedIcon />}
                    >
                      जानकारी लें
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card className="store-card reveal">
                  <div className="store-image-wrap">
                    <img
                      src={groceryStoreImage}
                      alt="Grocery store में फल और सब्जियाँ"
                      loading="lazy"
                    />
                    <Chip label="किराना और खाद्य सामग्री" />
                  </div>
                  <CardContent>
                    <Typography variant="h5">Grocery Store</Typography>
                    <Typography>
                      आटा, चावल, दाल, तेल, मसाले और रसोई की जरूरी सामग्री।
                    </Typography>
                    <Button
                      href={waLink(
                        "मुझे Grocery Store के बारे में जानकारी चाहिए।",
                      )}
                      target="_blank"
                      endIcon={<ArrowForwardRoundedIcon />}
                    >
                      जानकारी लें
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Container>
        </section>

        <section className="fresh-section">
          <Container maxWidth="lg">
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={5}>
                <Box className="reveal">
                  <Typography className="eyebrow">ताज़गी हर दिन</Typography>
                  <Typography variant="h3" component="h2">
                    फल और सब्जियाँ,
                    <br />
                    <span>सेहत का खजाना</span>
                  </Typography>
                  <Typography className="section-copy">
                    अपने क्षेत्र के स्थानीय विक्रेताओं से फल और सब्जियाँ खरीदने
                    का आसान रास्ता। उपलब्धता और कीमत की पुष्टि संबंधित दुकानदार
                    से की जाएगी।
                  </Typography>
                  <Button
                    variant="contained"
                    href={waLink("मुझे फल और सब्जियों की उपलब्धता जाननी है।")}
                    target="_blank"
                    endIcon={<ArrowForwardRoundedIcon />}
                  >
                    उपलब्धता पूछें
                  </Button>
                </Box>
              </Grid>
              <Grid item xs={12} md={7}>
                <div className="fresh-gallery reveal">
                  <img
                    className="fresh-main"
                    src={freshVegetablesImage}
                    alt="ताज़ी हरी सब्जियाँ"
                    loading="lazy"
                  />
                  <img
                    className="fresh-small"
                    src={freshFruitsImage}
                    alt="ताज़े फल"
                    loading="lazy"
                  />
                  <div className="fresh-stamp">
                    ताज़ा
                    <br />
                    और स्थानीय
                  </div>
                </div>
              </Grid>
            </Grid>
          </Container>
        </section>

        <section id="services" className="section">
          <Container maxWidth="lg">
            <SectionTitle
              eyebrow="हम क्या करते हैं"
              title="एक मंच, सहयोग के कई रास्ते"
              text="खरीदारी, स्थानीय व्यापार और सामाजिक सहयोग—तीनों को जोड़ने की कोशिश।"
              center
            />
            <Grid container spacing={2.5} className="service-grid">
              {services.map((s) => (
                <Grid item xs={12} sm={6} md={3} key={s.title}>
                  <Card className={`service-card ${s.color} reveal`}>
                    <CardContent>
                      <span className="service-icon">{s.icon}</span>
                      <Chip label={s.tag} size="small" />
                      <Typography variant="h6">{s.title}</Typography>
                      <Typography>{s.desc}</Typography>
                      <Button
                        href={
                          s.title.includes("Social")
                            ? "#social"
                            : s.title.includes("Business")
                              ? "#partners"
                              : waLink(`${s.title} के बारे में जानकारी चाहिए।`)
                        }
                        target={
                          s.title.includes("Business") ||
                          s.title.includes("Social")
                            ? undefined
                            : "_blank"
                        }
                        endIcon={<ArrowForwardRoundedIcon />}
                      >
                        और जानें
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </section>

        <section id="partners" className="partner-section">
          <Container maxWidth="lg">
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <Box className="reveal">
                  <Typography className="eyebrow light">
                    स्थानीय व्यापार को नई पहचान
                  </Typography>
                  <Typography variant="h3" component="h2">
                    क्या आप दुकानदार हैं?
                  </Typography>
                  <Typography className="partner-copy">
                    Sahyog Mart से जुड़कर अपनी दुकान की जानकारी अधिक लोगों तक
                    पहुँचाएँ। शुरुआत स्थानीय दुकानदारों के साथ साझेदारी से होगी।
                  </Typography>
                  <Stack spacing={1.2} className="partner-benefits">
                    <span>
                      <CheckCircleOutlineRoundedIcon /> आपकी दुकान की डिजिटल
                      पहचान
                    </span>
                    <span>
                      <CheckCircleOutlineRoundedIcon /> नए ग्राहकों तक पहुँचने
                      का अवसर
                    </span>
                    <span>
                      <CheckCircleOutlineRoundedIcon /> स्थानीय स्तर पर सहयोग
                    </span>
                  </Stack>
                  <Button
                    variant="contained"
                    color="secondary"
                    href={waLink(
                      "नमस्ते, मैं Sahyog Mart से दुकानदार के रूप में जुड़ना चाहता हूँ।",
                    )}
                    target="_blank"
                    endIcon={<ArrowForwardRoundedIcon />}
                  >
                    WhatsApp पर जुड़ें
                  </Button>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box className="partner-photo reveal">
                  <img
                    src={generalStoreImage}
                    alt="स्थानीय किराना दुकान"
                    loading="lazy"
                  />
                  <div className="partner-photo-caption">
                    <StorefrontRoundedIcon />
                    <span>
                      <b>स्थानीय दुकानें, मजबूत समुदाय</b>
                      <small>साझेदारी से आगे बढ़ें</small>
                    </span>
                  </div>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        <section id="social" className="section social-section">
          <Container maxWidth="lg">
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <Box className="social-art reveal">
                  <div className="social-circle">
                    <VolunteerActivismRoundedIcon />
                  </div>
                  <div className="social-leaf leaf-a" />
                  <div className="social-leaf leaf-b" />
                  <Typography>
                    सहयोग से
                    <br />
                    बदलाव
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box className="reveal">
                  <Typography className="eyebrow">
                    समाज के साथ, समाज के लिए
                  </Typography>
                  <Typography variant="h3" component="h2">
                    छोटी मदद, बड़ा बदलाव
                  </Typography>
                  <Typography className="section-copy">
                    Sahyog Social Help के माध्यम से जरूरतमंद परिवारों की पहचान,
                    सत्यापन और सहयोग की दिशा में काम करने का उद्देश्य है। सहायता
                    और योगदान की प्रक्रिया पारदर्शी तथा उचित नियमों के अनुरूप
                    रखी जाएगी।
                  </Typography>
                  <Button
                    variant="contained"
                    href={waLink(
                      "मैं Sahyog Social Help के बारे में जानकारी चाहता/चाहती हूँ।",
                    )}
                    target="_blank"
                    endIcon={<ArrowForwardRoundedIcon />}
                  >
                    सामाजिक पहल जानें
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>

        <section className="join-section">
          <Container maxWidth="md">
            <Box className="join-card reveal">
              <div>
                <Typography className="eyebrow light">
                  Sahyog परिवार का हिस्सा बनें
                </Typography>
                <Typography variant="h3">
                  आप भी बदलाव की इस पहल से जुड़ें!
                </Typography>
                <Typography>
                  दुकानदार, ग्राहक या स्वयंसेवक—आपका सहयोग हमारे लिए महत्वपूर्ण
                  है।
                </Typography>
              </div>
              <Button
                variant="contained"
                color="secondary"
                href={waLink(
                  "नमस्ते, मैं Sahyog Mart से जुड़ना चाहता/चाहती हूँ।",
                )}
                target="_blank"
                endIcon={<ArrowForwardRoundedIcon />}
              >
                अभी जुड़ें
              </Button>
            </Box>
          </Container>
        </section>

        <section id="contact" className="section contact-section">
          <Container maxWidth="lg">
            <SectionTitle
              eyebrow="हमसे बात करें"
              title="आपका सहयोग, हमारी ताकत"
              text="सवाल, सुझाव या साझेदारी के लिए हमसे संपर्क करें।"
              center
            />
            <Grid container spacing={2.5} className="contact-grid">
              <Grid item xs={12} md={4}>
                <Card className="contact-card">
                  <PhoneRoundedIcon />
                  <Typography variant="h6">फोन</Typography>
                  <Typography>{PHONE}</Typography>
                  <Button href={`tel:${PHONE}`}>कॉल करें</Button>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card className="contact-card">
                  <MailOutlineRoundedIcon />
                  <Typography variant="h6">ईमेल</Typography>
                  <Typography>{EMAIL}</Typography>
                  <Button href={`mailto:${EMAIL}`}>ईमेल करें</Button>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card className="contact-card">
                  <LocationOnOutlinedIcon />
                  <Typography variant="h6">सेवा क्षेत्र</Typography>
                  <Typography>{AREA}</Typography>
                  <Button
                    href={waLink(
                      "मैं Sahyog Mart के सेवा क्षेत्र के बारे में जानना चाहता/चाहती हूँ।",
                    )}
                    target="_blank"
                  >
                    जानकारी लें
                  </Button>
                </Card>
              </Grid>
            </Grid>
          </Container>
        </section>
      </main>

      <footer className="footer">
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <a href="#home" className="footer-brand">
                <img src={logo} alt="Sahyog Mart logo" />
                <span>
                  <b>Sahyog Mart</b>
                  <small>साथ मिलकर, आगे बढ़ें!</small>
                </span>
              </a>
              <Typography className="footer-about">
                स्थानीय व्यापार को बढ़ावा देने और सामाजिक सहयोग को मजबूत बनाने
                की एक पहल।
              </Typography>
              <Stack direction="row" spacing={1} className="social-links">
                <IconButton
                  aria-label="WhatsApp"
                  component="a"
                  href={waLink()}
                  target="_blank"
                >
                  <WhatsAppIcon />
                </IconButton>
                <IconButton
                  aria-label="Instagram"
                  component="a"
                  href="#contact"
                >
                  <InstagramIcon />
                </IconButton>
                <IconButton aria-label="Facebook" component="a" href="#contact">
                  <FacebookRoundedIcon />
                </IconButton>
              </Stack>
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography className="footer-heading">त्वरित लिंक</Typography>
              {navItems.map(([label, href]) => (
                <a className="footer-link" href={href} key={href}>
                  {label}
                </a>
              ))}
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography className="footer-heading">हमारी सेवाएँ</Typography>
              <a className="footer-link" href="#stores">
                General Store
              </a>
              <a className="footer-link" href="#stores">
                Grocery Store
              </a>
              <a className="footer-link" href="#services">
                Sahyog Business
              </a>
              <a className="footer-link" href="#social">
                Social Help & Seva Dal
              </a>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography className="footer-heading">संपर्क जानकारी</Typography>
              <p className="footer-contact">
                <PhoneRoundedIcon /> {PHONE}
              </p>
              <p className="footer-contact">
                <MailOutlineRoundedIcon /> {EMAIL}
              </p>
              <p className="footer-contact">
                <LocationOnOutlinedIcon /> {AREA}
              </p>
              <Button
                className="footer-whatsapp"
                variant="contained"
                href={waLink()}
                target="_blank"
                startIcon={<WhatsAppIcon />}
              >
                WhatsApp पर संपर्क
              </Button>
            </Grid>
          </Grid>
          <Divider className="footer-divider" />
          <Box className="footer-bottom">
            <Typography>
              © {new Date().getFullYear()} Sahyog Mart. सर्वाधिकार सुरक्षित।
            </Typography>
            <Stack direction="row" spacing={2}>
              <a href="/privacy-policy.html">Privacy Policy</a>
              <a href="/terms.html">Terms</a>
              <a href="/refund-policy.html">Refund Policy</a>
            </Stack>
            <IconButton
              className="back-top"
              aria-label="ऊपर जाएँ"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <KeyboardArrowUpRoundedIcon />
            </IconButton>
          </Box>
        </Container>
      </footer>

      <a
        className="floating-whatsapp"
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp पर संपर्क करें"
      >
        <WhatsAppIcon />
      </a>
      <Snackbar
        open={toast}
        autoHideDuration={5000}
        onClose={() => setToast(false)}
      >
        <Alert severity="success" onClose={() => setToast(false)}>
          WhatsApp में आपका संदेश तैयार है।
        </Alert>
      </Snackbar>
    </>
  );
}

export default App;
