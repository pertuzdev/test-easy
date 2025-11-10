import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

function usePayment() {
  const { selectDoctor } = useSelector((store) => store.userAppointmentReducer);
  const { fullObject, selectCompany } = useSelector((store) => store.dashboardReducer);
  const { cartItems, cartCompany } = useSelector((store) => store.cartReducer);
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const [title, setTitle] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [serviceTitle, setServiceTitle] = useState('');
  const [pageTitle, setPageTitle] = useState('');
  const [companyAvatar, setCompanyAvatar] = useState(null);
  const [isShowCompany, setIsShowCompany] = useState(false);
  const [isShowAddress, setIsShowAddress] = useState(false);
  const [isInSitu, setIsInSitu] = useState(false);
  const [isShowFileUpload, setIsShowFileUpload] = useState(false);
  const [isShowPaymentOption, setIsShowPaymentOption] = useState(false);
  const [isShowCalender, setIsShowCalender] = useState(false);
  const [isShowCredit, setIsShowCredit] = useState(false);
  const [isShowContactNumber, setIsShowContactNumber] = useState(false);

  useEffect(() => {
    if (fullObject?.type === 'specialty') {
      setTitle(selectDoctor?.full_name);
      setSubTitle('');
      setPageTitle('Detalles de tu cita');
      setIsShowCompany(true);
      setServiceTitle('');
      setCompanyAvatar(selectDoctor?.avatar);
      setIsShowPaymentOption(true);
      setIsShowCalender(true);
      setIsShowAddress(true);
      setIsShowCredit(true);
    } else if (fullObject?.type === 'general') {
      setTitle('Consulta General EasyMD');
      setSubTitle('');
      setPageTitle('Detalles de tu cita');
      setIsShowCompany(true);
      setServiceTitle('');
      setIsShowPaymentOption(true);
      setIsShowCalender(true);
      setIsShowAddress(true);
      setIsShowCredit(true);
    } else if (fullObject?.type === 'psychology') {
      setTitle('Consulta de Psicología');
      setSubTitle('');
      setPageTitle('Detalles de tu cita');
      setIsShowCompany(true);
      setServiceTitle('');
      setIsShowPaymentOption(true);
      setIsShowCalender(true);
      setIsShowAddress(true);
      setIsShowCredit(true);
    } else if (fullObject?.type === 'pediatric') {
      setTitle('Consulta Pediátrica');
      setSubTitle('');
      setPageTitle('Detalles de tu cita');
      setIsShowCompany(true);
      setServiceTitle('');
      setIsShowPaymentOption(true);
      setIsShowCalender(true);
      setIsShowAddress(true);
      setIsShowCredit(true);
    } else if (cartCompany?.type === 0) {
      setTitle('Confirma tus datos');
      setSubTitle('Farmacia Familiar');
      setPageTitle('Detalles de entrega');
      !userData?.phone_number && setIsShowContactNumber(true);
      setIsShowPaymentOption(true);
      setIsShowCredit(true);
      setIsShowAddress(true);
      setIsShowFileUpload(true);
    } else if (cartCompany?.type === 7 || cartCompany?.type === 6 || cartCompany?.type === 3) {
      if(Array.isArray(cartItems?.[0]?.variants) && cartItems?.[0]?.variants.length > 0) {
        const variant = cartItems?.[0]?.variants?.find((item) => item.id === cartItems?.[0]?.variant_id);
        const isInSitu = variant?.name !== 'Presencial';
        setIsInSitu(isInSitu);
      }
      setIsShowCompany(true);
      setTitle(cartCompany?.name);
      setServiceTitle(fullObject?.title);
      setSubTitle('');
      setCompanyAvatar(
        Array.isArray(selectCompany?.photo) && selectCompany?.photo.length > 0
          ? selectCompany?.photo[0]
          : null
      );
      setPageTitle('Detalles de tu cita');
      setIsShowPaymentOption(true);
      setIsShowCredit(true);
      setIsShowCalender(true);
      setIsShowAddress(true);
    } else if (cartCompany?.type === 1) {
      setIsShowCompany(true);
      setTitle(cartCompany?.name);
      setServiceTitle(fullObject?.title);
      setSubTitle('');
      setCompanyAvatar(
        Array.isArray(selectCompany?.photo) && selectCompany?.photo.length > 0
          ? selectCompany?.photo[0]
          : null
      );
      setPageTitle('Detalles de tu cita');
      setIsShowPaymentOption(true);
      setIsShowCredit(true);
      setIsShowAddress(true);
      setIsShowCalender(true);
    } else if (cartCompany?.type === 4) {
      setTitle('Confirma tus datos');
      setSubTitle(cartCompany?.name);
      setPageTitle('Detalles de entrega');
      !userData?.phone_number && setIsShowContactNumber(true);
      setIsShowPaymentOption(true);
      setIsShowCredit(true);
      setIsShowAddress(true);
      setIsShowFileUpload(true);
    } else if (cartCompany?.type === 5) {
      setIsShowCompany(true);
      setTitle(cartCompany?.name);
      setServiceTitle(fullObject?.title);
      setSubTitle('');
      setCompanyAvatar(
        Array.isArray(cartCompany?.photo) && cartCompany?.photo.length > 0
          ? cartCompany?.photo[0]
          : null
      );
      setPageTitle('Detalles de tu cita');
      setIsShowPaymentOption(true);
      setIsShowCredit(true);
      setIsShowCalender(true);
      setIsShowAddress(true);
    } else if (cartCompany?.type === 8) {
      setTitle('Confirma tus datos');
      setSubTitle(cartCompany?.name);
      setPageTitle('Detalles de tu cita');
      setIsShowPaymentOption(true);
      setIsShowAddress(true);
    }
  }, []);
  return {
    title,
    subTitle,
    pageTitle,
    serviceTitle,
    companyAvatar,
    isShowCompany,
    isShowAddress,
    isInSitu,
    isShowFileUpload,
    isShowPaymentOption,
    isShowCredit,
    isShowCalender,
    isShowContactNumber,
  };
}

export default usePayment;
