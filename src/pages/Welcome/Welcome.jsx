import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import fondoVideo from "../../assets/BGVideo.mp4"; // <-- tu video de fondo 💖

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <Box
      onClick={() => navigate("/pregunta")} // Toda la pantalla clickeable
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        px: 2,
        cursor: "pointer", // indica que se puede tocar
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

      {/* 📱 Estilos para móvil */}
      <style>
        {`
          video {
            width: 100% !important;
            height: 100% !important;
            object-fit: cover !important;
          }

          /* Ajuste extra para pantallas MUY pequeñas */
          @media (max-width: 480px) {
            video {
              min-width: 100% !important;
              min-height: 100% !important;
              width: auto !important;
              height: auto !important;
            }
          }
        `}
      </style>

      {/* Capa encima del video (opcional) */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
        }}
      />

      {/* CONTENIDO */}
      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <Typography variant="h5" sx={{ color: "#fff" }}>
            Toca cualquier lugar para continuar...
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Welcome;
