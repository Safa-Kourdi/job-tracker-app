import {
  Box,
  InputAdornment,
  MenuItem,
  TextField,
  ToggleButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export type SortKey = "newest" | "oldest" | "company";

interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  sort: SortKey;
  onSortChange: (v: SortKey) => void;
  overdueOnly: boolean;
  onOverdueChange: (v: boolean) => void;
}

export default function BoardToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  overdueOnly,
  onOverdueChange,
}: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        mb: 2,
        alignItems: "center",
      }}
    >
      <TextField
        size="small"
        placeholder="Search company or position"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        sx={{ flex: 1, minWidth: { xs: "100%", sm: 220 } }}
        //sx={{ flex: 1, minWidth: 220 }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />

      <TextField
        select
        size="small"
        label="Sort by"
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortKey)}
        sx={{ minWidth: 160 }}
      >
        <MenuItem value="newest">Newest first</MenuItem>
        <MenuItem value="oldest">Oldest first</MenuItem>
        <MenuItem value="company">Company A-Z</MenuItem>
      </TextField>

      <ToggleButton
        value="overdue"
        size="small"
        color="error"
        selected={overdueOnly}
        onChange={() => onOverdueChange(!overdueOnly)}
      >
        Overdue only
      </ToggleButton>
    </Box>
  );
}
