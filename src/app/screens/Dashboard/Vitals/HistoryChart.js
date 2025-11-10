import React from 'react';
import { Text } from 'react-native';
import { StyleSheet, View, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width - 20;

export default function HistoryChart({
  labels,
  data,
  legend,
  days,
  segments = 4,
  yLabel = null,
  data2 = null,
  range = false,
  ...otherProps
}) {
  // Instantiate the iterator
  let yLabelIterator;
  if (yLabel !== null) {
    yLabelIterator = yLabel();
  }

  if (!data) {return null;}
  const mapped = {
    data,
    color: (opacity = 1) => `rgba(90, 147, 254, ${opacity})`, // optional
  };
  const mapped2 = {
    data: data2,
    color: (opacity = 1) => `rgba(52, 168, 83, ${opacity})`,
  };
  if (!mapped) {
    return null;
  }

  const _labels = [];

  // changing varibale names -> these variable are used to skip dates at x-axis if we have less space for dates
  var skip_date1 = 0;
  var skip_date2 = 0;
  var skip_date3 = 0;

  return (
    <View style={{ marginVertical: 20, marginLeft: -25 }}>
      {!yLabel && !data2 && (
        <LineChart
          data={{
            labels: labels,
            datasets: [mapped],
          }}
          width={screenWidth} // from react-native
          height={220}
          //   verticalLabelRotation={-80}
          segments={segments}
          formatXLabel={(value) => {
            const date = new Date(parseInt(value)).getDate();
            if (days > 16) {
              skip_date1 = skip_date1 + 1;
              if (skip_date1 % 2 === 0) {
                return '';
              }
            }
            if (_labels.includes(date)) {
              return '';
            }
            _labels.push(date);
            return date;
          }}
          //   formatYLabel={() => yLabelIterator.next().value}
          yAxisInterval={1} // optional, defaults to 1
          {...otherProps}
          chartConfig={{
            backgroundColor: '#fff',
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            decimalPlaces: 2, // optional, defaults to 2dp
            color: (opacity = 1) => `rgba(64, 152, 253, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(29, 43, 55, ${opacity})`, //rgb(29, 43, 55)
            style: {
              borderRadius: 16,
            },
            propsForDots: {
              r: '3',
              strokeWidth: '2',
              stroke: '#08307C',
            },
            propsForLabels: {},
          }}
          bezier
          style={{
            marginVertical: 0,
            borderRadius: 8,
          }}
        />
      )}

      {!yLabel && data2 && (
        <LineChart
          data={{
            labels: labels,
            datasets: [mapped, mapped2],
            // legend: [legend],
          }}
          width={screenWidth}
          height={220}
          formatXLabel={(value) => {
            const date = new Date(parseInt(value)).getDate();
            if (days > 16) {
              skip_date2 = skip_date2 + 1;
              if (skip_date2 % 2 === 0) {
                return '';
              }
            }
            if (_labels.includes(date)) {
              return '';
            }
            _labels.push(date);
            return date;
          }}
          segments={segments}
          yAxisInterval={1}
          {...otherProps}
          fromZero={true}
          chartConfig={{
            backgroundColor: '#fff',
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(64, 152, 253, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(29, 43, 55, ${opacity})`, //rgb(29, 43, 55)
            style: {
              borderRadius: 16,
            },

            propsForDots: {
              r: '3',
              strokeWidth: '2',
              stroke: '#08307C',
            },
            propsForLabels: {},
          }}
          bezier
          style={{
            marginVertical: 0,
            borderRadius: 8,
          }}
        />
      )}

      {yLabel && (
        <LineChart
          data={{
            labels: labels,
            datasets: [
              mapped,
              {
                data: [1], // min
                color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`, // optional
                withDots: false,
              },
              {
                data: [5], // max
                color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`, // optional
                withDots: false,
              },
            ],
            // legend: [legend],
          }}
          formatYLabel={() => yLabelIterator.next().value}
          width={screenWidth} // from react-native
          height={220}
          segments={4}
          yAxisInterval={4} // optional, defaults to 1
          {...otherProps}
          fromZero={true}
          yLabelsOffset={5}
          formatXLabel={(value) => {
            const date = new Date(parseInt(value)).getDate();
            if (days > 16) {
              skip_date3 = skip_date3 + 1;
              if (skip_date3 % 2 === 0) {
                return '';
              }
            }
            if (_labels.includes(date)) {
              return '';
            }
            _labels.push(date);
            return date;
          }}
          chartConfig={{
            backgroundColor: '#fff',
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            decimalPlaces: 2, // optional, defaults to 2dp
            color: (opacity = 1) => `rgba(64, 152, 253, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(29, 43, 55, ${opacity})`,
            style: {
              borderRadius: 16,
            },
            propsForDots: {
              r: '3',
              strokeWidth: '2',
              stroke: '#08307C',
            },
          }}
          bezier
          style={{
            marginVertical: 0,
            borderRadius: 8,
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
