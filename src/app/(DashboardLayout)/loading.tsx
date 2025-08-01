import { Box, Typography, Paper, LinearProgress } from "@mui/material";

const Loading = () => {
  return (
    <Box
      minHeight="60vh"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      bgcolor="#f9fafe"
    >
      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 3,
          mb: 3,
          width: 320,
          maxWidth: "95vw",
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        {/* Modern infinite loading bar */}
        <Box sx={{ width: "100%", mb: 2 }}>
          <LinearProgress
            color="primary"
            sx={{
              height: 7,
              borderRadius: 8,
              bgcolor: "#eef2f8",
              "& .MuiLinearProgress-bar": {
                borderRadius: 8,
              },
            }}
          />
        </Box>
        <Typography
          color="primary"
          fontWeight={600}
          fontSize={17}
          sx={{ letterSpacing: 0.5 }}
        >
          Loading dashboard...
        </Typography>
      </Paper>
    </Box>
  );
};

export default Loading;
