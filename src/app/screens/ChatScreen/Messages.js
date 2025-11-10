import React, { useCallback, useMemo } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../../utils';
import EmptyChat from './EmptyChat';
import Message from './Message';

function Messages({ messages, messageLoading, onEndReached, ...props }) {
  const renderItem = useCallback(
    ({ item }) => <Message key={item.key} message={item} {...props} />,
    []
  );
  const keyExtractor = (item) => item._id;
  const renderListEmptyComponent = () => <EmptyChat loading={messageLoading} />;
  const renderListFooterComponent = () => {
    if (!messageLoading) {return null;}
    return (
      <View style={{ marginVertical: 30 }}>
        <ActivityIndicator size="small" color={colors.primaryColor1} />
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.messagesContainer}>
        <FlatList
          ref={props.flatListRef}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.2}
          initialNumToRender={20}
          contentContainerStyle={{ padding: 10, flex: messages?.length ? undefined : 1 }}
          data={messages}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          inverted={Array.isArray(messages) && messages.length > 0 ? true : false}
          ListEmptyComponent={renderListEmptyComponent}
          ListFooterComponent={renderListFooterComponent}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messagesContainer: {
    width: '100%',
    flex: 1,
  },
});

export default Messages;
