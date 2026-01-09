// src/redux/slices/profileSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserProfile {
  name: string;
  phone: string;
  email: string;
}

interface ProfileState {
  user: UserProfile | null;
  loading: boolean;
}

const initialState: ProfileState = {
  user: null,
  loading: false,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<UserProfile>) => {
      state.user = action.payload;
      state.loading = false;
    },
    clearProfile: state => {
      state.user = null;
      state.loading = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setProfile, clearProfile, setLoading } = profileSlice.actions;
export default profileSlice.reducer;
