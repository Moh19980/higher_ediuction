"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axiosInstance from "@/lib/axios";

import {
  Avatar,
  Box,
  Card,
  Chip,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  Tooltip,
  Typography,
  Paper,
  useTheme,
} from "@mui/material";
import {
  blueGrey,
  deepPurple,
  indigo,
  green,
  red,
} from "@mui/material/colors";
import PersonIcon from "@mui/icons-material/Person";
import EventNoteIcon from "@mui/icons-material/EventNote";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import PublicIcon from "@mui/icons-material/Public";
import NotesIcon from "@mui/icons-material/Notes";
import { motion, AnimatePresence } from "framer-motion";

/* ---------------- types ---------------- */
interface StudentStatus {
  status_type: string;
  date: string;
  reason: string;
  details: Record<string, any>;
}
interface Student {
  student_id: number;
  full_name: string;
  phone_number: string;
  country: string;
  email: string;
  gender: string;
  acceptance_year: string;
  started_at: string;
  notes: string;
  last_status: StudentStatus;
  Acceptance?: string;
  acceptance?: string;
}

/* ---------------- helpers ---------------- */
const fmtDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        year: "numeric",
        month: "short",
        day: "2-digit",
      })
    : "—";

/* ---------------- component ---------------- */
export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const theme = useTheme();

  /* fetch */
  useEffect(() => {
    (async () => {
      try {
        const { data } = await axiosInstance.get(`/api/v1/students/${id}`);
        setStudent(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  /* quick states ------------------------------------------- */
  if (loading)
    return (
      <Box sx={{ maxWidth: 1000, mx: "auto", py: 4, px: 2 }}>
        <Skeleton
          animation="wave"
          variant="rounded"
          height={320}
          sx={{ borderRadius: 6 }}
        />
      </Box>
    );

  if (error || !student)
    return (
      <Box sx={{ textAlign: "center", py: 4 }}>
        <Typography variant="h5" color="error">
          ⚠️ تعذر جلب البيانات
        </Typography>
      </Box>
    );

  /* derived ------------------------------------------- */
  const statusColor =
    student.last_status.status_type === "Continuous"
      ? green[600]
      : student.last_status.status_type === "Stopped"
      ? red[600]
      : deepPurple[500];

  const acceptance =
    (student as any).Acceptance ?? (student as any).acceptance ?? "";

  /* keys to hide from status.details */
  const hiddenKeys = [
    "status_id",
    "student_id",
    "graduation_id",
    "continuous_id",
    "supervisor_id",
    "leader",
    "teacher_id",
  ];
  const detailEntries = Object.entries(student.last_status.details || {}).filter(
    ([k]) => !hiddenKeys.includes(k)
  );

  /* ---------------- render ---------------- */
  return (
    <Box
      sx={{
        maxWidth: 1000,
        mx: "auto",
        py: { xs: 3, md: 4 },
        px: 2,
      }}
    >
      {/* ---------- header card ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Card
          sx={{
            borderRadius: 4,
            boxShadow: "0 4px 24px rgba(40,40,120,0.08)",
            overflow: "hidden",
            position: "relative",
            px: { xs: 3, md: 4 },
            py: { xs: 3, md: 4 },
            mb: 4,
          }}
        >
          {/* subtle gradient ribbon */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              opacity: 0.3,
              background:
                "linear-gradient(135deg, rgba(102,126,234,0.25) 0%, rgba(118,75,162,0.25) 100%)",
            }}
          />

          <Grid container spacing={3} alignItems="center" sx={{ zIndex: 1 }}>
            {/* avatar */}
            <Grid
              item
              xs={12}
              sm={3}
              md={2}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Avatar
                sx={{
                  bgcolor: indigo[50],
                  width: 80,
                  height: 80,
                  fontSize: 40,
                  boxShadow: 3,
                }}
              >
                <PersonIcon sx={{ color: deepPurple[600], fontSize: 40 }} />
              </Avatar>
            </Grid>

            {/* basic info */}
            <Grid item xs={12} sm={9} md={10}>
              <Stack
                direction="row"
                spacing={1.2}
                flexWrap="wrap"
                alignItems="center"
              >
                <Typography variant="h4" fontWeight={700}>
                  {student.full_name}
                </Typography>

                <Chip
                  label={`سنة: ${student.acceptance_year}`}
                  sx={{
                    bgcolor: blueGrey[50],
                    fontSize: 13,
                    height: 26,
                    fontWeight: 600,
                  }}
                />

                <Chip
                  label={`الحالة: ${student.last_status.status_type}`}
                  sx={{
                    bgcolor: statusColor,
                    color: "#fff",
                    fontSize: 13,
                    height: 26,
                    fontWeight: 600,
                  }}
                />

                {/* optional acceptance/program chip */}
                {acceptance && (
                  <Chip
                    label={acceptance}
                    sx={{
                      bgcolor: theme.palette.secondary.light,
                      color: theme.palette.secondary.contrastText,
                      fontSize: 13,
                      height: 26,
                      fontWeight: 600,
                    }}
                  />
                )}
              </Stack>

              <Divider sx={{ my: 1.5 }} />

              {/* meta mini-row */}
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Mini icon={<PhoneIcon />} value={student.phone_number} />
                <Mini icon={<EmailIcon />} value={student.email} />
                <Mini icon={<PublicIcon />} value={student.country} />
                <Mini icon={<EventNoteIcon />} value={fmtDate(student.started_at)} />
              </Stack>
            </Grid>
          </Grid>
        </Card>
      </motion.div>

      {/* ---------- tabs ---------- */}
      <Paper
        elevation={0}
        component={motion.div}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        sx={{
          borderRadius: 3,
          boxShadow: "0 2px 12px rgba(40,40,120,0.06)",
        }}
      >
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          textColor="secondary"
          indicatorColor="secondary"
          sx={{
            px: 2,
            minHeight: 48,
            "& .MuiTab-root": { fontSize: 15, minWidth: 110, fontWeight: 600 },
          }}
        >
          <Tab label="ملاحظات" />
          <Tab label="آخر حالة" />
        </Tabs>
        <Divider />

        <Box sx={{ p: 3, minHeight: 120 }}>
          <AnimatePresence mode="wait">
            {tab === 0 ? (
              <motion.div
                key="notes"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {student.notes ? (
                  <Typography fontSize={16}>{student.notes}</Typography>
                ) : (
                  <Typography color="text.secondary">
                    لا توجد ملاحظات
                  </Typography>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <Stack spacing={1.4}>
                  <Mini
                    icon={<EventNoteIcon />}
                    value={fmtDate(student.last_status.date)}
                  />
                  <Mini
                    icon={<NotesIcon />}
                    value={student.last_status.reason || "—"}
                  />
                  {detailEntries.map(([k, v]) => (
                    <Mini key={k} value={`${k}: ${v}`} />
                  ))}
                </Stack>
              </motion.div>
            )}
          </AnimatePresence>
        </Box>
      </Paper>
    </Box>
  );
}

/* ---------------- shared atoms ---------------- */
function Mini({
  icon,
  value,
}: {
  icon?: React.ReactNode;
  value: React.ReactNode;
}) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1}
      sx={{ mr: 1, mb: 0.6 }}
    >
      {icon && (
        <Box
          sx={{
            width: 28,
            height: 28,
            bgcolor: blueGrey[50],
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            color: deepPurple[600],
            fontSize: 17,
          }}
        >
          {icon}
        </Box>
      )}
      <Tooltip title={typeof value === "string" ? value : ""}>
        <Typography fontSize={14.5} fontWeight={600} sx={{ wordBreak: "break-all" }}>
          {value}
        </Typography>
      </Tooltip>
    </Stack>
  );
}
