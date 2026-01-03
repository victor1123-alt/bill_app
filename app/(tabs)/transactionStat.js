import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, List } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Svg, Rect, Line, Text as SvgText } from 'react-native-svg';

export default function TransactionStat() {
  const insets = useSafeAreaInsets();

  // Dummy transaction history
  const transactions = [
    { id: 1, date: '2023-12-01', amount: 500, type: 'credit', description: 'Deposit' },
    { id: 2, date: '2023-12-05', amount: -200, type: 'debit', description: 'Purchase' },
    { id: 3, date: '2023-12-10', amount: 300, type: 'credit', description: 'Refund' },
    { id: 4, date: '2023-12-15', amount: -150, type: 'debit', description: 'Payment' },
    { id: 5, date: '2023-12-20', amount: 400, type: 'credit', description: 'Bonus' },
    { id: 6, date: '2023-12-25', amount: -100, type: 'debit', description: 'Fee' },
    { id: 7, date: '2023-12-30', amount: 600, type: 'credit', description: 'Top-up' },
     { id: 8, date: '2023-12-01', amount: 500, type: 'credit', description: 'Deposit' },
    { id: 9, date: '2023-12-05', amount: -200, type: 'debit', description: 'Purchase' },
    { id: 10, date: '2023-12-10', amount: 300, type: 'credit', description: 'Refund' },
    { id: 11, date: '2023-12-15', amount: -150, type: 'debit', description: 'Payment' },
    { id: 12, date: '2023-12-20', amount: 400, type: 'credit', description: 'Bonus' },
    { id: 13, date: '2023-12-25', amount: -100, type: 'debit', description: 'Fee' },
    { id: 14, date: '2023-12-30', amount: 600, type: 'credit', description: 'Top-up' },
  ];

  // Sort transactions
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  // Build cumulative balance
  let cumulative = 0;
  const candles = sorted.map(t => {
    const open = cumulative;
    cumulative += t.amount;
    const close = cumulative;

    return {
      open,
      close,
      high: Math.max(open, close),
      low: Math.min(open, close),
      label: new Date(t.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    };
  });

  /* ===============================
     Chart Configuration
  ================================ */
  const chartHeight = 240;
  const candleWidth = 14;
  const candleGap = 16;
  const labelHeight = 30;

  const prices = candles.flatMap(c => [c.open, c.close]);
  const minValue = Math.min(...prices);
  const maxValue = Math.max(...prices);

  const scaleY = value =>
    ((maxValue - value) / (maxValue - minValue)) *
      (chartHeight - 60) +
    20;

  const chartWidth =
    candles.length * (candleWidth + candleGap) + 40;

  return (
    <ScrollView
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* ===============================
          Balance Candle Chart
      ================================ */}
      <Card style={styles.card}>
        <Card.Title title="Balance Trend" titleStyle={styles.title} />
        <Card.Content>
          <View style={{ flexDirection: 'row' }}>
            {/* Price scale */}
            <View style={styles.scale}>
              <Text style={styles.scaleText}>{maxValue}</Text>
              <Text style={styles.scaleText}>
                {Math.round((maxValue + minValue) / 2)}
              </Text>
              <Text style={styles.scaleText}>{minValue}</Text>
            </View>

            {/* Chart */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <Svg width={chartWidth} height={chartHeight + labelHeight}>
                {candles.map((c, i) => {
                  const x = i * (candleWidth + candleGap) + 20;

                  const openY = scaleY(c.open);
                  const closeY = scaleY(c.close);
                  const highY = scaleY(c.high);
                  const lowY = scaleY(c.low);

                  const bullish = c.close >= c.open;
                  const color = bullish ? '#0ECB81' : '#F6465D';

                  return (
                    <React.Fragment key={i}>
                      {/* Wick */}
                      <Line
                        x1={x + candleWidth / 2}
                        y1={highY}
                        x2={x + candleWidth / 2}
                        y2={lowY}
                        stroke={color}
                        strokeWidth={1}
                      />

                      {/* Candle body */}
                      <Rect
                        x={x}
                        y={Math.min(openY, closeY)}
                        width={candleWidth}
                        height={Math.max(Math.abs(openY - closeY), 3)}
                        fill={color}
                        rx={2}
                      />

                      {/* Date label */}
                      <SvgText
                        x={x + candleWidth / 2}
                        y={chartHeight + 20}
                        fill="#9CA3AF"
                        fontSize="10"
                        textAnchor="middle"
                      >
                        {c.label}
                      </SvgText>
                    </React.Fragment>
                  );
                })}
              </Svg>
            </ScrollView>
          </View>
        </Card.Content>
      </Card>

      {/* ===============================
          Transaction History
      ================================ */}
      <Card style={styles.card}>
        <Card.Title title="Transaction History" titleStyle={styles.title} />
        <Card.Content>
          {transactions.map(item => (
            <List.Item
              key={item.id}
              title={item.description}
              description={item.date}
              right={() => (
                <Text
                  style={[
                    styles.amount,
                    item.type === 'credit'
                      ? styles.credit
                      : styles.debit,
                  ]}
                >
                  {item.type === 'credit' ? '+' : '-'}₦
                  {Math.abs(item.amount)}
                </Text>
              )}
              titleStyle={{ color: 'white' }}
              descriptionStyle={{ color: 'gray' }}
            />
          ))}
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

/* ===============================
   Styles
=============================== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141326',
    padding: 20,
  },
  card: {
    backgroundColor: '#1e1e2e',
    marginBottom: 20,
  },
  title: {
    color: 'white',
  },
  scale: {
    width: 45,
    height: 240,
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  scaleText: {
    color: 'white',
    fontSize: 12,
  },
  amount: {
    fontSize: 16,
  },
  credit: {
    color: '#0ECB81',
  },
  debit: {
    color: '#F6465D',
  },
});
