import Colors from '../../styles/Colors';

export const NativeStackNavbarStyle = {
  title: '',
  tintColor: Colors.navbarPrimaryTint,
  backgroundColor: Colors.navbarBackground,
  centerTitle: 'center' as 'center' | 'left',
  headerBackButtonDisplayMode: 'default' as 'default' | 'minimal',

  // Search Icon
  showSearchIcon: false,
  searchIconSize: 22,
  searchIconColor: Colors.navbarSecondaryTint,

  // Cart Icon
  showCartIcon: false,
  cartIconSize: 22,
  cartIconColor: Colors.navbarSecondaryTint,

  // Notification Icon
  showNotificationIcon: false,
  notificationIconSize: 22,
  notificationIconColor: Colors.navbarSecondaryTint,

  // Filter Icon
  showFilterIcon: false,
  filterIconSize: 22,
  filterIconColor: Colors.navbarSecondaryTint,
};

export default NativeStackNavbarStyle;
