import { motion } from "framer-motion";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import fondoVideo from "../../assets/BGVideo2.mp4"; // <-- tu video de fondo 💖

const Accept = () => {
  // Lanza el confetti cuando entra a la ruta
  useEffect(() => {
    const duration = 2000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        spread: 60,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        px: 2,
      }}
    >
      {/* 🎥 VIDEO DE FONDO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
        src={fondoVideo}
      />

      {/* Contenedor translúcido */}
      <Box
        sx={{
          background: "rgba(255, 255, 255, 0.15)", // translucido
          backdropFilter: "blur(30px)", // suaviza el fondo
          p: 4,
          maxWidth: 450,
          width: "100%",
          position: "relative",
          zIndex: 2,
          borderRadius: 3,
        }}
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Typography
            variant="h3"
            sx={{ fontWeight: "bold", mb: 2, color: "#000" }}
          >
            Siiiiiii ❤️🥰
          </Typography>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <Typography variant="h2">💖💞💖</Typography>
          </motion.div>
        </motion.div>
      </Box>
    </Box>
  );
};

export default Accept;
