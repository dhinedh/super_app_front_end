import {Text, View} from 'react-native';
import React from 'react';
import {PrimaryButton} from '../../common/Buttons/PrimaryButton';
import {Order, OrderStatus} from '../../../types/order';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {OrderStackParamList} from '../../../types/navigation';
import {OrderDetailsStyles} from './OrderDetails';

type OrderActionsProps = {
  order: Order;
};

const OrderActions = ({order}: OrderActionsProps) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<OrderStackParamList>>();

  return (
    <View style={OrderDetailsStyles.buttonContainer}>
      {order.status === OrderStatus.Delivered && (
        <>
          <PrimaryButton
            buttonText={'Rate The Order'}
            onPress={() => navigation.navigate('OrderRate')}
          />
          <View>
            <PrimaryButton
              buttonText={'Return'}
              onPress={() => navigation.navigate('OrderReturn', {order})}
            />
            <Text style={OrderDetailsStyles.policyText}>
              Return policy ends on 17 September ‘24
            </Text>
          </View>
        </>
      )}

      {order.status === OrderStatus.InProgress && (
        <PrimaryButton
          buttonText={'Cancel Order'}
          onPress={() => navigation.navigate('OrderCancel')}
        />
      )}

      {order.status === OrderStatus.Cancelled && (
        <Text style={OrderDetailsStyles.cancelledText}>
          This order was cancelled
        </Text>
      )}
    </View>
  );
};

export default OrderActions;
