"use client";
import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Card,
  Chip,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Typography,
  Paper,
} from "@mui/material";
import {
  blueGrey,
  deepPurple,
  indigo,
  lightBlue,
  green,
  pink,
} from "@mui/material/colors";
import PersonIcon from "@mui/icons-material/Person";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import EmailIcon from "@mui/icons-material/Email";
import PublicIcon from "@mui/icons-material/Public";
import axiosInstance from "@/lib/axios";
import { useParams } from "next/navigation";

/* Teacher Type */
interface Teacher {
  teacher_id: number;
  full_name: string;
  phone_number: string;
  email: string;
  country: string;
  working_location: string;
  job_title: string;
  academic_title: string;
  subspecialty: string;
  internal: boolean;
  gender: string;
}

export default function TeacherProfile() {
  const { id } = useParams<{ id: string }>();
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axiosInstance.get(`/api/v1/teachers/${id}`);
        setTeacher(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading)
    return (
      <Box sx={{ maxWidth: 900, mx: "auto", py: 7 }}>
        <Skeleton variant="rounded" height={300} sx={{ borderRadius: 5 }} />
      </Box>
    );

  if (error || !teacher)
    return (
      <Box sx={{ textAlign: "center", py: 12 }}>
        <Typography variant="h5" color="error">
          ⚠️ تعذر جلب بيانات المدرّس
        </Typography>
      </Box>
    );

  // Color for gender
  const genderChip = teacher.gender?.toLowerCase() === "female"
    ? { label: "أنثى", color: pink[200], text: pink[900] }
    : { label: "ذكر", color: lightBlue[100], text: indigo[800] };

  // Internal/External
  const internalChip = teacher.internal
    ? { label: "داخلي", color: green[100], text: green[900] }
    : { label: "خارجي", color: "#ffe0e6", text: pink[700] };

  return (
    <Box
      sx={{
        maxWidth: 1200,
        mx: "auto",
        py: 4,
        px: 2,
      }}
    >
      <Card
        sx={{
          borderRadius: 4,
          boxShadow: "0 4px 24px 0 rgba(60,72,128,0.08)",
          p: { xs: 3, md: 5 },
          mb: 3,
          background: "#fff",
        }}
      >
        <Stack direction={{ xs: "column", md: "row" }} spacing={4} alignItems="center">
          {/* Avatar */}
          <Avatar
            sx={{
              bgcolor: blueGrey[50],
              width: 88,
              height: 88,
              fontSize: 45,
              boxShadow: 2,
            }}
          >
            {/* You can use gender icon if you prefer */}
            {teacher.gender?.toLowerCase() === "female" ? (
              <PersonIcon sx={{ color: pink[400], fontSize: 60 }} />
            ) : (
              <PersonIcon sx={{ color: indigo[400], fontSize: 60 }} />
            )}
          </Avatar>

          {/* Info section */}
          <Stack spacing={1.5} flex={1}>
            <Typography variant="h4" fontWeight={800}>
              {teacher.full_name}
            </Typography>
            <Stack direction="row" spacing={1.2}>
              <Chip
                label={genderChip.label}
                sx={{
                  bgcolor: genderChip.color,
                  color: genderChip.text,
                  fontWeight: 600,
                  px: 2,
                }}
              />
              <Chip
                label={internalChip.label}
                sx={{
                  bgcolor: internalChip.color,
                  color: internalChip.text,
                  fontWeight: 600,
                  px: 2,
                }}
              />
            </Stack>
            <Typography
              variant="subtitle1"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              {teacher.job_title} – {teacher.academic_title}
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600, color: "#3c4687" }}>
              {teacher.working_location}
            </Typography>
            {teacher.subspecialty && (
              <Typography variant="body1" color="primary" sx={{ fontWeight: 700 }}>
                تخصص فرعي: {teacher.subspecialty}
              </Typography>
            )}
            <Divider sx={{ my: 1.5, opacity: 0.18 }} />
           <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
              <InfoRow icon={<LocalPhoneIcon />} label="Phone Number" value={teacher.phone_number} />
              <InfoRow icon={<EmailIcon />} label="email" value={teacher.email} />
              <InfoRow icon={<PublicIcon />} label="country" value={teacher.country} />
            </Stack>
          </Stack>
        </Stack>
      </Card>
      {/* إذا تريد تضيف Tabs لاحقاً، سهل جداً */}
    </Box>
  );
}

/* صف صغير لكل معلومة */
function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 1 }}>
      <Box
        sx={{
          width: 32,
          height: 32,
          bgcolor: blueGrey[50],
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          color: deepPurple[600],
        }}
      >
        {icon}
      </Box>
      <Typography sx={{ fontWeight: 600, minWidth: 80 }}>{label}:</Typography>
      <Typography fontWeight={500} sx={{ wordBreak: "break-all" }}>
        {value}
      </Typography>
    </Stack>
  );
}
