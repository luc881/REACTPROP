import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import fondoGif from "../../assets/mi-fondo.gif"; // <-- tu fondo GIF 💖

const noTexts = [
  "No 🥺",
  "¿Segura? 🥺",
  "Piénsalo tantito 😳",
  "No seas mala 😭",
  "¿De verdad no? 😢",
  "Me rompiste el cora 💔",
  "Pero yo te quiero 😖",
  "Una oportunidad 😫",
  "No digas que nooo 😭",
  "Por favorcito 🥺💗",
  "Inténtalo conmigo 🥹💞",
];

const VIBRATION_THRESHOLD = 3;

const Pregunta = () => {
  const navigate = useNavigate();
  const [yesScale, setYesScale] = useState(1);
  const [noClickCount, setNoClickCount] = useState(0);

  const handleNo = () => {
    setYesScale((prev) => Math.min(prev + 0.28, 4.2));
    setNoClickCount((prev) => prev + 1);
  };

  const noMessage = noTexts[noClickCount % noTexts.length];
  const shouldVibrate = noClickCount >= VIBRATION_THRESHOLD;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",

        // 🎀 FONDO GIF
        backgroundImage: `url(${fondoGif})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",

        overflow: "hidden",
        position: "relative",
        px: 2,
      }}
    >
      {/* Capa translúcida de fondo de la caja */}
      <Box
        sx={{
          background: "rgba(255, 255, 255, 0.15)", // translucido
          backdropFilter: "blur(25px)", // suaviza el fondo
          p: 4,
          maxWidth: 450,
          width: "100%",
          position: "relative",
          zIndex: 2,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", mb: 3, color: "#000" }}
          >
            Tengo algo importante que preguntarte… ❤️
          </Typography>

          <Typography variant="h4" sx={{ mb: 3, color: "#000" }}>
            ¿Quieres ser mi novia?
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 3,
              flexWrap: "wrap",
              mt: 2,
            }}
          >
            {/* BOTÓN SÍ */}
            <motion.div
              animate={{
                padding: `${0.4 * yesScale}rem ${1 * yesScale}rem`,
                rotate: shouldVibrate ? [0, -1, 1, 0] : 0,
              }}
              transition={{
                rotate: {
                  repeat: shouldVibrate ? Infinity : 0,
                  duration: 0.15,
                },
                padding: {
                  type: "spring",
                  stiffness: 260,
                  damping: 16,
                },
              }}
              style={{ display: "inline-block", borderRadius: "14px" }}
            >
              <motion.div
                animate={{ scale: [1, 1.14, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: "#ff4545ff",
                    "&:hover": { backgroundColor: "#E64646" },
                    fontSize: `${1.3 * yesScale}rem`,
                  }}
                  onClick={() => navigate("/accept")}
                >
                  Sí ❤️
                </Button>
              </motion.div>
            </motion.div>

            {/* BOTÓN NO */}
            <Button
              onClick={handleNo}
              variant="outlined"
              size="large"
              sx={{
                borderColor: "#ff8ba7",
                color: "#ff8ba7",
                px: 4,
                py: 1.5,
                fontSize: "1.2rem",
              }}
            >
              {noMessage}
            </Button>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
};

export default Pregunta;
