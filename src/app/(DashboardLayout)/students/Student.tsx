"use client";
import React, { useState, useEffect } from "react";
import {
  Avatar,
  Box,
  CircularProgress,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import { useRouter } from "next/navigation";   // ← NEW
import axiosInstance from "@/lib/axios";

/* ───────── tiny debounce hook ───────── */
function useDebounce<T>(value: T, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

const StudentPage = () => {
  /* ───────── state ───────── */
  const [students, setStudents] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [prevUrl, setPrevUrl] = useState<string | null>(null);
  const debouncedSearch = useDebounce(search, 400);

  const router = useRouter();                // ← NEW

  /* ───────── fetcher ───────── */
  const fetchStudents = async (url?: string) => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(
        url ?? `/api/v1/students?full_name=${debouncedSearch}&limit=10&page=1`
      );
      setStudents(res.data.result);
      setNextUrl(res.data.next);
      setPrevUrl(res.data.previous);
    } catch {
      setStudents([]);
    }
    setLoading(false);
  };

  /* first load + whenever search changes */
  useEffect(() => {
    fetchStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  /* ───────── pagination handlers ───────── */
  const handlePaginate = (url: string | null) => url && fetchStudents(url);

  /* ───────── render ───────── */
  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", py: 2, direction: "ltr" }}>
      <Typography variant="h5" fontWeight={600} mb={2} textAlign="center">
        قائمة الطلبة
      </Typography>

      {/* search */}
      <Box
        sx={{
          p: 2,
          mb: 3,
          borderRadius: 3,
          border: "1px solid #e0e7ef",
        }}
      >
        <TextField
          fullWidth
          size="medium"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث عن اسم طالب"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#888" }} />
              </InputAdornment>
            ),
          }}
          sx={{
            background: "#fafcff",
            borderRadius: 2,
            "& fieldset": { borderColor: "#90caf9" },
          }}
        />
      </Box>

      {/* table */}
      <Paper sx={{ borderRadius: 3, boxShadow: 1, overflow: "hidden" }}>
        <TableContainer sx={{ maxHeight: 500 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow sx={{ background: "#f5f7fa" }}>
                <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Avatar</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Student Name</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    <CircularProgress size={28} />
                  </TableCell>
                </TableRow>
              ) : students.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    <Typography color="text.secondary">لا يوجد نتائج</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                students.map((s, idx) => (
                  <TableRow
                    key={s.student_id ?? idx}
                    hover
                    onClick={() => router.push(`/students/${s.student_id}`)} // ← NEW
                    sx={{
                      cursor: "pointer",                                    // ← NEW
                      "&:nth-of-type(odd)": { background: "#fafbff" },
                      transition: "background 0.2s",
                      "&:hover": { background: "#eef4ff" },
                    }}
                  >
                    <TableCell sx={{ fontFamily: "monospace" }}>
                      {s.student_id}
                    </TableCell>
                    <TableCell>
                      <Avatar
                        src={s.avatar_url || undefined}
                        sx={{ bgcolor: "#d1e9fc", color: "#1976d2" }}
                      >
                        <PersonIcon />
                      </Avatar>
                    </TableCell>
                    <TableCell>
                      <Typography fontWeight={500}>{s.full_name}</Typography>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* pagination */}
      <Stack direction="row" justifyContent="space-between" mt={2}>
        <IconButton
          onClick={() => handlePaginate(prevUrl)}
          disabled={!prevUrl}
          sx={{
            color: prevUrl ? "#1976d2" : "#bbb",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          السابق
        </IconButton>
        <IconButton
          onClick={() => handlePaginate(nextUrl)}
          disabled={!nextUrl}
          sx={{
            color: nextUrl ? "#1976d2" : "#bbb",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          التالي
        </IconButton>
      </Stack>
    </Box>
  );
};

export default StudentPage;
