// /* src/redux/authSlice.ts */
// import {createSlice, PayloadAction} from '@reduxjs/toolkit';
// import {storeToken, removeToken} from '../../services/authService';

// interface User {
//   name?: string;
//   email: string;
//   phone?: string;
//   password: string | null;
//   token?: string;
// }

// interface AuthState {
//   user: User | null;
// }

// const initialState: AuthState = {
//   user: null,
// };

// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     signIn: (state,action: PayloadAction<User>,) => {
//       state.user = action.payload;
//       if (action.payload.token) {
//         storeToken(action.payload.token);
//       }    
//     },
//     signUp: (state,action: PayloadAction<User>,
//     ) => {
//       state.user = action.payload;
//       if (action.payload.token) {
//         storeToken(action.payload.token);
//       }
//     },
//     signOut: state => {
//       state.user = null;
//       removeToken(); // Remove token on sign out
//     },
//   },
// });

// export const {signIn, signUp, signOut} = authSlice.actions;
// export default authSlice.reducer;




/* src/redux/authSlice.ts */
import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {storeToken, removeToken} from '../../services/authService';

interface AuthState {
  user: {email: string; password: string | null; token?: string} | null;
}

const initialState: AuthState = {
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn: (
      state,
      action: PayloadAction<{
        email: string;
        password: string | null;
        token: string;
      }>,
    ) => {
      state.user = action.payload;
      storeToken(action.payload.token); // Store token in AsyncStorage
    },
    signUp: (
      state,
      action: PayloadAction<{
        email: string;
        password: string | null;
        token: string;
      }>,
    ) => {
      state.user = action.payload;
      storeToken(action.payload.token); // Store token in AsyncStorage
    },
    signOut: state => {
      state.user = null;
      removeToken(); // Remove token on sign out
    },
  },
});

export const {signIn, signUp, signOut} = authSlice.actions;
export default authSlice.reducer;
