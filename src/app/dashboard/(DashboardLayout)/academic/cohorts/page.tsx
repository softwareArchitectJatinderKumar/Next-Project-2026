"use client";
import * as React from 'react';
import { Box, Divider, Typography } from '@mui/material';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { useState } from 'react';
import Cohorts from '@/app/components/views/CohortPageViews/Cohorts';
import PageContainer from '@/app/components/container/PageContainer';
import SelectedCohorts from '@/app/components/views/CohortPageViews/CohortPRogress/SelectedCohorts';
import Breadcrumb from '../../layout/shared/breadcrumb/Breadcrumb';

// Define tab interface for type safety
interface TabItem {
  value: string;
  label: string;
  component: React.ReactNode;
}

const BREADCRUMB_ITEMS = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Cohorts",
  },
];

const TAB_ITEMS: TabItem[] = [
  {
    value: '1',
    label: 'Cohort',
    component: <Cohorts />
  },
  {
    value: '2',
    label: 'Progress',
    component: <SelectedCohorts />
  }
];

const SelectCohorts = () => {
  const [activeTab, setActiveTab] = useState<string>('1');

  const handleTabChange = (_: React.SyntheticEvent, newValue: string) => {
    setActiveTab(newValue);
  };

  return (
    <PageContainer title="Cohorts" description="this is Cohorts Interface">
      <Breadcrumb title="Cohorts" items={BREADCRUMB_ITEMS} />
      <TabContext value={activeTab}>
        <Box>
          <TabList 
            onChange={handleTabChange} 
            aria-label="cohort tabs"
          >
            {TAB_ITEMS.map((tab) => (
              <Tab 
                key={tab.value} 
                label={
                  <Typography variant="h5" component="span">
                    {tab.label}
                  </Typography>
                }
                value={tab.value} 
              />
            ))}
          </TabList>
        </Box>
        
        <Divider />
        
        <Box bgcolor="grey.200" mt={2}>
          {TAB_ITEMS.map((tab) => (
            <TabPanel key={tab.value} value={tab.value}>
              {tab.component}
            </TabPanel>
          ))}
        </Box>
      </TabContext>
    </PageContainer>
  );
};

export default SelectCohorts;