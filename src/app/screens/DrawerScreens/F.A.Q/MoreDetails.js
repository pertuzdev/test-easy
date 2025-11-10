import React, { useEffect, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Components
import { CommonHeader, GenericIcon } from '../../../components';
// Utils
import { colors, hp, font, pixel, wp } from '../../../utils';
import { ScrollView } from 'react-native-virtualized-view';

export default function MoreDetails({ route }) {
  const { type, name } = route.params;
  const [data, setData] = useState([]);
  const [selectItem, setSelectItem] = useState();

  const toggleTermsCollapsed = (val) => {
    if (selectItem == val) {
      setSelectItem();
    } else {
      setSelectItem(val);
    }
  };

  const CouponsQA = [
    {
      id: 0,
      question: '¿Cómo adquirir los cupones?',
      answer:
        'Visita la sección de cupones dentro de la app. Explora las opciones disponibles, agrega a tu carrito de compras y paga. Al final de la transacción verás la opción de descargar tu cupón.',
    },
    {
      id: 1,
      question: '¿Cómo uso mis cupones?',
      answer:
        'Preséntate al comercio o clínica afiliada con el código de tu cupón que descargastes de la app',
    },
    {
      id: 2,
      question: '¿Los cupones tienen vencimiento?',
      answer:
        'En su mayoría no, pero te aconsejamos utilizarlos en un rango no mayor a 2 meses. Si hay cupones especiales que tienen una fecha de vencimiento corta, estos normalmente son los códigos más atractivos.',
    },
    {
      id: 3,
      question: '¿Qué hago si tengo dudas sobre los cupones?',
      answer:
        ' Escribe tus dudas en la sección de Soporte EasyMD y en pocos minutos nuestro equipo te estará contactando',
    },
  ];

  const PreguntasGeneralsQA = [
    {
      id: 0,
      question: '¿Es seguro proporcionar información personal en la aplicación?',
      answer:
        'Sí, garantizamos la seguridad y confidencialidad de tus datos. Utilizamos medidas de seguridad avanzadas para proteger tu información',
    },
    {
      id: 1,
      question: '¿Cómo elijo y pago un plan en la aplicación?',
      answer:
        'Después de crear tu perfil, selecciona el menú superior izquierdo y escoge ‘Planes’. Los pagos se realizan de manera segura a través de la aplicación agregando tu tarjeta de crédito o débito',
    },
    {
      id: 2,
      question: '¿Cómo accedo a las consultas médicas y psicológicas ilimitadas?',
      answer:
        ' Una vez que hayas seleccionado y pagado tu plan, puedes agendar consultas médicas y psicológicas directamente desde la aplicación. No hay límite en la cantidad de consultas',
    },
    {
      id: 3,
      question: '¿Cómo solicitar medicamentos a domicilio desde la farmacia?',
      answer:
        'Puedes solicitar medicamentos a domicilio a través de la sección FARMACIAS en la aplicación. Selecciona los productos, realiza el pago y espera la entrega',
    },
    {
      id: 4,
      question: '¿Cómo solicitar exámenes de laboratorio a domicilio?',
      answer:
        'Desde la aplicación, puedes pedir exámenes de laboratorio a un excelente costo y con atención profesional. Elige la fecha y hora que deseas que lleguen a hacerte el examen, coloca tu forma de pago y listo',
    },
    {
      id: 5,
      question: '¿Cómo puedo aprovechar las promociones y descuentos disponibles?',
      answer:
        'Mantente actualizado con nuestras promociones a través de la aplicación. Podrás ver cupones de descuento que aplica durante el proceso de pago. Si ya cuentas con un plan EasyMD, tendrás descuento en todas los servicios',
    },
    {
      id: 6,
      question: '¿Cómo agendo consultas con especialistas?',
      answer:
        'En la sección de especialistas, elige el profesional que necesitas consultar, selecciona una fecha y hora conveniente, y paga tu cita.',
    },
    {
      id: 7,
      question: '¿Tengo acceso a médicos especialistas o nada más a consulta general?',
      answer: ': Esto será variable dependiendo de tu plan.',
    },
    {
      id: 8,
      question: '¿Las sesiones psicológicas como son?',
      answer: 'Pueden ser por chat o por videollamada',
    },
    {
      id: 9,
      question: '¿A partir de qué hora se puede tener una consulta?',
      answer: 'Las consultas son 24/7. Siempre estaremos para ti.',
    },
  ];
  const EasyCreditosQA = [
    {
      id: 0,
      question: '¿Cómo recibo EasyCreditos? ',
      answer:
        'Logra tus metas  de pasos y recibirás créditos. Además te los podremos asignar en caso de devoluciones',
    },
    {
      id: 1,
      question: '¿En qué servicios puedo usar mis EasyCreditos?',
      answer:
        'En todo lo que esté disponible en la app y cupo valor puedas pagar con tus créditos. No puedes utilizar EasyCreditos y cupones al mismo tiempo',
    },
    {
      id: 2,
      question: '¿Mis EasyCreditos vencen?  ',
      answer: 'No vencen, puedes acumular y aprovechar este beneficio cuando desees',
    },
    {
      id: 3,
      question: '¿Qué hago si tengo dudas sobre EasyCreditos? ',
      answer:
        ' Escribe tus dudas en la sección de Soporte EasyMD y en pocos minutos nuestro equipo te estará contactando.',
    },
  ];
  useEffect(() => {
    switch (type) {
      case 1:
        return setData(PreguntasGeneralsQA);
      case 2:
        return setData(CouponsQA);
      case 3:
        return setData(EasyCreditosQA);
      default:
        break;
    }
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader title="Preguntas Frecuentes" showTitleDescription={name} />
      <ScrollView>
        <View style={styles.contentContainer}>
          <FlatList
            data={data}
            keyExtractor={(item) => item?.id.toString()}
            renderItem={({ item, index }) => {
              const showCollapse = item?.id != selectItem;

              return (
                <View
                  style={{
                    borderBottomWidth: 0.5,
                    borderColor: colors.descriptionColor,
                    paddingVertical: 5,
                  }}
                >
                  <TouchableOpacity
                    style={[styles.questionContainer]}
                    onPress={() => toggleTermsCollapsed(index)}
                  >
                    <Text style={styles.questionText}>{item?.question}</Text>
                    <GenericIcon
                      isMaterialCommunityIcons
                      name={showCollapse ? 'plus' : 'minus'}
                      style={styles.icon}
                    />
                  </TouchableOpacity>
                  {!showCollapse && <Text style={styles.answerText}>{item?.answer}</Text>}
                </View>
              );
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingTop: hp(40),
  },
  contentContainer: {
    paddingHorizontal: wp(16),
    paddingBottom: hp(40),
  },
  questionContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingTop: hp(16),
    justifyContent: 'space-between',

    marginHorizontal: wp(16),
    borderColor: 'rgba(93, 108, 112, 0.50)',
  },
  questionText: {
    ...font(600, 14, colors.primaryColor1),
    width: '80%',
  },
  icon: {
    fontSize: pixel(24),
  },
  answerText: {
    marginTop: 10,
    fontSize: 16,
    ...font(400, 12, colors.descriptionColor),
    // lineHeight: 24,
    width: '90%',
    textAlign: 'left',
    paddingHorizontal: wp(16),
  },
});
