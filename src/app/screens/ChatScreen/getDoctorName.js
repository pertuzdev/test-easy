export default function getDoctorName(doctor) {
  const prefix = doctor?.sex === 'male' || !doctor?.sex ? '' : '';
  return prefix + (doctor?.fullName || doctor?.name);
}
