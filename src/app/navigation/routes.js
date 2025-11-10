import {
  MedicalData,
  Plans,
  ProfileData,
  Signup,
  SplashScreen,
  WelcomeScreen,
  welcomeBanner,
} from '../screens';
import MyDrawer from './DrawerNavigator';
import ChatScreen from '../screens/ChatScreen';
import Login from '../screens/Auth/login/login';
import Profile from '../screens/Profile/Profile';
import LabTest from '../screens/Profile/LabTest';
import FAQ from '../screens/DrawerScreens/F.A.Q/FAQ';
import Medita from '../screens/Dashboard/Medita/Medita';
import Vitals from '../screens/Dashboard/Vitals/Vitals';
import PlanCheck from '../screens/Dashboard/Vitals/PlanCheck';
import Vastmindz from '../screens/Dashboard/Vitals/Vastmindz';
import OrderStatus from '../components/OrderStatus/OrderStatus';
import UserEspecialist from '../screens/Profile/UserEspecialist';
import Pharmacy from '../screens/Dashboard/labsPharmacy/Pharmacy';
import GenericModal from '../components/GenericModal/GenericModal';
import MoreMedicalInfo from '../screens/Auth/signup/MoreMedialInfo';
import RateYourOrder from '../components/OrderStatus/RateYourOrder';
import MedicalHistory from '../screens/Auth/account/MedicalHistory';
import AccountProfile from '../screens/Auth/account/AccountProfile';
import Beneficiary from '../screens/DrawerScreens/Plans/Beneficiary';
import MoreDetails from '../screens/DrawerScreens/F.A.Q/MoreDetails';
import Addresses from '../screens/DrawerScreens/Addresses/Addresses';
import AfterSignupBaner from '../screens/Auth/signup/AfterSignupBaner';
import PaymentErrorPage from '../components/ErrorPages/PaymentErrorPage';
import ProductScreen from '../screens/Dashboard/labsPharmacy/ProductItem';
import PharmacyItem from '../screens/Dashboard/labsPharmacy/PharmacyItem';
import CouponOrderStatus from '../components/OrderStatus/CouponOrderStatus';
import AddNewAddress from '../screens/DrawerScreens/Addresses/AddNewAddress';
import BeneficiaryCart from '../screens/DrawerScreens/Plans/BeneficiaryCart';
import ChatSupportInetiate from '../screens/ChatSupport/ChatSupportInetiate';
import LoadingLottieCheckout from '../components/Loders/LoadingLottieCheckout';
import ConsultasMedicas1 from '../screens/Dashboard/Consultas/ConsultasMedicas1';
import PaymentMethod from '../screens/DrawerScreens/PaymentMethod/PaymentMethod';
import BeneficiaryPayment from '../screens/DrawerScreens/Plans/BeneficiaryPayment';
import NewAddressDetails from '../screens/DrawerScreens/Addresses/NewAddressDetails';
import AddPaymentMethod from '../screens/DrawerScreens/PaymentMethod/AddPaymentMethod';
import AddPaymentCardSuccess from '../screens/DrawerScreens/PaymentMethod/AddPaymentSuccess';
import SingleScheduleCalender from '../screens/Dashboard/CommonScreen/SingleScheduleCalender';
import PaymentScreenAppointment from '../screens/Dashboard/CommonScreen/PaymentScreenAppointment';
import Vitals2 from '../screens/Dashboard/Vitals/Vitals2';
import PlanCart from '../screens/DrawerScreens/Plans/PlanCart';
import PlanUpgradeCart from '../screens/DrawerScreens/Plans/PlanUpgradeCart';
import VitalResults from '../screens/Dashboard/Vitals/VitalResults';
import Vivanta from '../components/Vivanta';
import MedicalConsultation from '../screens/Dashboard/Consultas/MedicalConsultation';
import EasyMdId from '../screens/DrawerScreens/EasyMdId';
import FeedBackScreen from '../screens/Dashboard/Consultas/FeedBackScreen';
import PharmacyList from '../screens/Dashboard/labsPharmacy/PharmacyList';
import Cart from '../screens/Dashboard/labsPharmacy/Cart';
import ProductItem from '../screens/Dashboard/labsPharmacy/ProductItem';
import SpecialistStart from '../screens/Dashboard/Specialists/SpecialistStart';
import DoctorProfile from '../screens/Dashboard/Specialists/DoctorProfile';
import SchedulingCalender from '../screens/Dashboard/CommonScreen/SchedulingCalender';
import Beneficieries from '../screens/DrawerScreens/Plans/Beneficiary';
import BeneficieryCart from '../screens/DrawerScreens/Plans/BeneficiaryCart';
import PaymentScreen from '../screens/Dashboard/CommonScreen/PaymentScreen';
import Coupons from '../screens/Dashboard/Coupons/Coupons';
import VitalDashboard from '../screens/Dashboard/Vitals/VitalDashboard';
import VitalsHistory from '../screens/Dashboard/Vitals/VitalsHistory';
import TermsAndConditions from '../screens/Dashboard/TermsAndConditions/TermsAndConditions';
import { Home, MoodTracker, Pedometer } from '../screens/Dashboard';
import { BusinessInfo, LottieContainer } from '../components';
import { EasyMdPlans } from '../components/EasyMdPlans';
import CancelPlanPage2 from '../screens/DrawerScreens/Plans/cancelPlanScreens/CancelPlanPage2';
import CancelPlanPage from '../screens/DrawerScreens/Plans/cancelPlanScreens/CancelPlanPage';
import CancelPageFinal from '../screens/DrawerScreens/Plans/cancelPlanScreens/CancelPageFinal';
import Perscription from '../screens/Activity/Perscription';
import AppointmentDetails from '../screens/Activity/AppointmentDetails';
import AppointmentDetailsConsultas from '../screens/Activity/AppointmentDetailsConsultas';
import Order from '../screens/Activity/Order';
import OrderRating from '../screens/Dashboard/labsPharmacy/Component/OrderRating';

export const logedInScreens = {
  MyDrawer: MyDrawer,
  Addresses: Addresses,
  AddNewAddresses: AddNewAddress,
  Pedometer: Pedometer,
  MedicalHistory: MedicalHistory,
  PharmacyItem: PharmacyItem,
  MoreMedicalInfo: MoreMedicalInfo,
  Pharmacy: Pharmacy,
  ProductScreen: ProductScreen,
  Profile: Profile,
  LabTest: LabTest,
  ProfileData: ProfileData,
  MedicalData: MedicalData,
  UserEspecialist: UserEspecialist,
  Plans: Plans,
  Beneficiary: Beneficiary,
  BeneficiaryCart: BeneficiaryCart,
  PlanCart: PlanCart,
  BeneficiaryPayment: BeneficiaryPayment,
  PaymentMethod: PaymentMethod,
  AddPaymentMethod: AddPaymentMethod,
  NewAddressDetails: NewAddressDetails,
  OrderStatus: OrderStatus,
  CouponOrderStatus: CouponOrderStatus,
  OrderRating: OrderRating,
  FAQ: FAQ,
  MoreDetails: MoreDetails,
  GenericModal: GenericModal,
  LottieContainer: LottieContainer,
  LoadingLottieCheckout: LoadingLottieCheckout,
  EasyMdPlans: EasyMdPlans,
  ChatScreen: ChatScreen,
  Medita: Medita,
  ChatSupportInetiate: ChatSupportInetiate,
  PaymentErrorPage: PaymentErrorPage,
  Vitals: Vitals,
  Vitals2: Vitals2,
  Vastmindz: Vastmindz,
  PlanCheck: PlanCheck,
  VitalResults: VitalResults,
  RateYourOrder: RateYourOrder,
  AddPaymentCardSuccess: AddPaymentCardSuccess,
  CancelPlanPage: CancelPlanPage,
  CancelPlanPage2: CancelPlanPage2,
  CancelPageFinal: CancelPageFinal,
  Perscription: Perscription,
  FeedBackScreen: FeedBackScreen,
  Vivanta: Vivanta,
  AppointmentDetails,
  AppointmentDetailsConsultas,
  Order,
};

export const notLogedInScreen = {
  SplashScreen: SplashScreen,
  WelcomeScreen: WelcomeScreen,
  Login: Login,
  Signup: Signup,
  WelcomeBanner: welcomeBanner,
  AfterSignupBaner: AfterSignupBaner,
  MedicalHistory: MedicalHistory,
  AccountProfile: AccountProfile,
  MoreMedicalInfo: MoreMedicalInfo,
  TermsAndConditions: TermsAndConditions,
};

export const homeNavigatorScreen = {
  Home: Home,
  ConsultasMedicas1: ConsultasMedicas1,
  MedicalConsultation: MedicalConsultation,
  Pedometer: Pedometer,
  MoodTracker: MoodTracker,
  ProfileData: ProfileData,
  MedicalData: MedicalData,
  LabTest: LabTest,
  UserEspecialist: UserEspecialist,
  EasyMdId: EasyMdId,
  EasyMdPlans: EasyMdPlans,
  PlanCart: PlanCart,
  PlanUpgradeCart: PlanUpgradeCart,
  PharmacyList: PharmacyList,
  Pharmacy: Pharmacy,
  PharmacyItem: PharmacyItem,
  Cart: Cart,
  ProductItem: ProductItem,
  SpecialistStart: SpecialistStart,
  DoctorProfile: DoctorProfile,
  SchedulingCalender: SchedulingCalender,
  PaymentMethod: PaymentMethod,
  AddPaymentMethod: AddPaymentMethod,
  Addresses: Addresses,
  AddNewAddresses: AddNewAddress,
  NewAddressDetails: NewAddressDetails,
  Plans: Plans,
  Beneficiary: Beneficieries,
  BeneficiaryCart: BeneficieryCart,
  BeneficiaryPayment: BeneficiaryPayment,
  PaymentScreen: PaymentScreen,
  PaymentScreenAppointment: PaymentScreenAppointment,
  BusinessInfo: BusinessInfo,
  Coupons: Coupons,
  VitalDashboard: VitalDashboard,
  VitalsHistory: VitalsHistory,
  SingleScheduleCalender: SingleScheduleCalender,
  TermsAndConditions: TermsAndConditions,
};
