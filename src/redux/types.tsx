/* src/redux/types.ts */
export interface RootState {
    auth: {
      user: { email: string } | null;
    };
    notifications: {
      count: number;
    };
    cart: {
      itemCount: number;
    };
  }