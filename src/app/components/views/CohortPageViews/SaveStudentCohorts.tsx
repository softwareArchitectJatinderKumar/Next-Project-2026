import { useEffect, useState, useRef } from "react";
import {
  Select,
  MenuItem,
  Snackbar,
  Grid,
  useMediaQuery,
  useTheme,
  Box,
} from "@mui/material";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { getsavecohortAction } from "@/app/actions/cohortAction/SelectCohortAction/getsavecohortAction";
import { useSession } from "next-auth/react";
import Button from "@mui/material/Button";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import MuiAlert from "@mui/material/Alert";
import { Companies } from "@/app/api/interfaces/academic/studentCohort/interface";

interface SaveCohortsProps {
  companiesData: any[];
  Selectedcohort: any[];
  onDataFetched: () => void; // Add this prop
}
const SaveStudentCohorts: React.FC<SaveCohortsProps> = ({
  companiesData,
  Selectedcohort,
  onDataFetched,
}) => {
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [selectedSalary, setSelectedSalary] = useState<string>("");
  const [companies, setCompanies] = useState<Companies[]>([]);
  const [saveCohort, setSaveCohort] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const isDataFetched = useRef(false);
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [selectedCompanyDetails, setSelectedCompanyDetails] =
    useState<any>(null);
  const [openToast, setOpenToast] = useState(false);
  const { data: session } = useSession();
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: { registerationNumber: number }[];
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user?.token) {
      throw new Error("Session or token is missing");
    } else {
      try {
        setLoading(true);
        const companiesWithIds = companiesData
          .flatMap((cohort) =>
            Array.isArray(cohort.id) ? cohort.id.join(",") : String(cohort.id)
          )
          .join(",");

        const allCompanies = companiesData.flatMap((cohort) => cohort.companies);
        const selectedCompanyData = allCompanies.find(
          (company) => company.name === selectedCompany
        );
        const selectedCompanyId = selectedCompanyData
          ? selectedCompanyData.id
          : "";
        const formData = {
          routeKey: "cohort.SaveStudentCohorts",
          method: "Post",
          body: {
            CompanyId: selectedCompanyId,
            CohortIds: companiesWithIds,
            RegNo: profilee.profileData[0]?.registerationNumber.toString(),
            Salary: selectedSalary,
          },
          IsFormData: false,
          IsQueryString: false,
        };
        const credentialsJson = JSON.stringify(formData);

        let splitValue = session.user.token.split("NEXT2121ANG");
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getsavecohortAction(Data);
        if (response.status === "success") {
          let apiData = response.ApiData;
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setSaveCohort(parsedData);
          setOpenToast(true);
          setSelectedCompany(selectedCompanyDetails.name);
          setSelectedSalary(selectedCompanyDetails.salary);
          // handleReset();
          onDataFetched();
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
      }
    }
  };
  useEffect(() => {
    if (session?.user?.token) {
      preFilled();
    }
  }, [session?.user?.token]);

  const preFilled = () => {
    if (Selectedcohort.length > 0 && Selectedcohort[0].salary) {
      const { salary, companyId } = Selectedcohort[0];
      setSelectedSalary(salary);
      const company = companiesData
        .flatMap((cohort) => cohort.companies)
        .find((company: { id: any }) => company.id.toString() === companyId);
      if (company) {
        setSelectedCompany(company.name);
      }
    }
  };

  const uniqueCompanies = Array.from(
    new Set(
      companiesData?.flatMap((cohort) =>
        cohort.companies?.map((company: { name: string }) => company.name)
      )
    )
  ).sort();

  const uniqueSalaries = Array.from(
    new Set(
      companiesData?.flatMap((cohort) =>
        cohort.companies?.map((company: { salary: number }) => company.salary)
      )
    )
  ).sort();
  const handleReset = () => {
    setSelectedCompany("");
    setSelectedSalary("");
  };
  return (
    <Box sx={{ mt: 3, p: 2 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value as string)}
                fullWidth
                displayEmpty
                size={isMobile ? "small" : "medium"}
              >
                <MenuItem value="" disabled>
                  Select Company
                </MenuItem>
                {uniqueCompanies.map((company) => (
                  <MenuItem key={company} value={company}>
                    {company}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Select
                value={selectedSalary}
                onChange={(e) => setSelectedSalary(e.target.value as string)}
                fullWidth
                displayEmpty
                size={isMobile ? "small" : "medium"}
              >
                <MenuItem value="" disabled>
                  Select Salary Range
                </MenuItem>
                {uniqueSalaries.map((salary) => (
                  <MenuItem key={salary} value={salary}>
                    {salary}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
          </Grid>
        </Grid>

        {/* Second row with buttons */}
        <Grid size={{ xs: 12 }}>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: isMobile ? "space-between" : "center",
            }}
          >
            <Button
              onClick={handleSubmit}
              variant="contained"
              sx={{
                width: isMobile ? "48%" : 120,
                height: 40,
              }}
              disabled={!selectedCompany || !selectedSalary}
            >
              Submit
            </Button>
            <Button
              onClick={handleReset}
              variant="text"
              color="error"
              sx={{
                width: isMobile ? "48%" : 120,
                height: 40,
              }}
            >
              Reset
            </Button>
          </Box>
        </Grid>

        {/* Toast Notification */}
        <Grid size={{ xs: 12 }}>
          <Snackbar
            open={openToast}
            autoHideDuration={3000}
            anchorOrigin={{ vertical: "top", horizontal: "center" }}
            onClose={() => setOpenToast(false)}
          >
            <MuiAlert
              onClose={() => setOpenToast(false)}
              severity="success"
              sx={{ width: "100%" }}
            >
              Cohort successfully updated!
            </MuiAlert>
          </Snackbar>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SaveStudentCohorts;
