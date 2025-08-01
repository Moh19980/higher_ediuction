"use client";
import { Grid, Box } from "@mui/material";
import PageContainer from "@/app/(DashboardLayout)/components/container/PageContainer";
// components

const Dashboard = () => {
  return (
    <PageContainer title="Dashboard" description="this is Dashboard">
      <Box>
        <Grid container spacing={3}>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            Hello
            <Grid container spacing={3}></Grid>
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          ></Grid>
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          ></Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default Dashboard;
