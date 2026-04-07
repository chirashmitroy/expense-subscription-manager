import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { TrendingUp, Target } from 'lucide-react';

const GoalProgressChart = ({ goals }) => {
  const chartRef = useRef();
  const [totalBalance, setTotalBalance] = useState(0);

  useEffect(() => {
    if (goals && goals.length > 0) {
      drawGoalProgressChart();
    }
    
    return () => {
      d3.selectAll('.goal-chart-tooltip').remove();
    };
  }, [goals]);

  const drawGoalProgressChart = () => {
    d3.select(chartRef.current).selectAll('*').remove();

    // Collect all transactions from all goals
    const allTransactions = [];
    goals.forEach(goal => {
      if (goal.transactions && goal.transactions.length > 0) {
        goal.transactions.forEach(txn => {
          allTransactions.push({
            date: new Date(txn.date),
            amount: txn.amount,
            description: txn.description || '',
            goalName: goal.name
          });
        });
      }
    });

    if (allTransactions.length === 0) {
      return;
    }

    // Sort by date
    allTransactions.sort((a, b) => a.date - b.date);

    // Calculate running balance
    let runningBalance = 0;
    const dataPoints = allTransactions.map(txn => {
      runningBalance += txn.amount;
      return {
        ...txn,
        balance: runningBalance
      };
    });

    // Add initial point at zero
    const firstDate = new Date(dataPoints[0].date);
    firstDate.setDate(firstDate.getDate() - 1);
    dataPoints.unshift({
      date: firstDate,
      amount: 0,
      balance: 0,
      description: 'Start',
      goalName: ''
    });

    setTotalBalance(runningBalance);

    const containerWidth = chartRef.current.offsetWidth;
    const margin = { top: 30, right: 30, bottom: 70, left: 80 };
    const width = containerWidth - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const svg = d3.select(chartRef.current)
      .append('svg')
      .attr('width', '100%')
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left}, ${margin.top})`);

    // Scales
    const x = d3.scaleTime()
      .domain(d3.extent(dataPoints, d => d.date))
      .range([0, width]);

    const y = d3.scaleLinear()
      .domain([0, d3.max(dataPoints, d => d.balance) * 1.1])
      .range([height, 0]);

    // Tooltip
    const tooltip = d3.select('body')
      .append('div')
      .attr('class', 'goal-chart-tooltip')
      .style('position', 'fixed')
      .style('background', 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)')
      .style('color', 'white')
      .style('padding', '12px 16px')
      .style('border-radius', '12px')
      .style('font-size', '13px')
      .style('font-weight', '600')
      .style('pointer-events', 'none')
      .style('opacity', 0)
      .style('z-index', 10000)
      .style('box-shadow', '0 10px 25px rgba(0,0,0,0.3)');

    // Grid lines
    svg.append('g')
      .attr('class', 'grid')
      .call(d3.axisLeft(y)
        .ticks(5)
        .tickSize(-width)
        .tickFormat('')
      )
      .style('stroke', '#E2E8F0')
      .style('stroke-opacity', 0.7);

    // X Axis
    svg.append('g')
      .attr('transform', `translate(0, ${height})`)
      .call(d3.axisBottom(x)
        .ticks(6)
        .tickFormat(d3.timeFormat('%b %d')))
      .selectAll('text')
      .attr('transform', 'rotate(-45)')
      .style('text-anchor', 'end')
      .style('font-size', '11px')
      .style('font-weight', '600')
      .style('fill', '#475569');

    // Y Axis
    svg.append('g')
      .call(d3.axisLeft(y)
        .ticks(5)
        .tickFormat(d => '₹' + d.toLocaleString('en-IN')))
      .selectAll('text')
      .style('font-size', '12px')
      .style('font-weight', '600')
      .style('fill', '#475569');

    // Draw line segments with different colors
    for (let i = 0; i < dataPoints.length - 1; i++) {
      const current = dataPoints[i];
      const next = dataPoints[i + 1];
      
      // Determine if this segment is going up (green) or down (red)
      const isIncrease = next.balance > current.balance;
      const segmentColor = isIncrease ? '#10B981' : '#EF4444';
      
      // Draw line segment
      svg.append('line')
        .attr('x1', x(current.date))
        .attr('y1', y(current.balance))
        .attr('x2', x(next.date))
        .attr('y2', y(next.balance))
        .attr('stroke', segmentColor)
        .attr('stroke-width', 3)
        .style('opacity', 0)
        .transition()
        .duration(800)
        .delay(i * 50)
        .style('opacity', 1);
    }

    // Add circles at data points
    svg.selectAll('.dot')
      .data(dataPoints.slice(1)) // Skip the initial point
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', d => x(d.date))
      .attr('cy', d => y(d.balance))
      .attr('r', 0)
      .attr('fill', d => d.amount > 0 ? '#10B981' : '#EF4444')
      .attr('stroke', 'white')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseover', function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr('r', 8);
        
        tooltip
          .style('opacity', 1)
          .html(`<div>
                  <strong>${d.goalName}</strong><br/>
                  <span style="color: ${d.amount > 0 ? '#6EE7B7' : '#FCA5A5'}; font-size: 16px;">
                    ${d.amount > 0 ? '+' : ''}₹${Math.abs(d.amount).toLocaleString('en-IN')}
                  </span><br/>
                  <span style="font-size: 11px; opacity: 0.9;">
                    Balance: ₹${d.balance.toLocaleString('en-IN')}
                  </span><br/>
                  ${d.description ? `<span style="font-size: 11px; opacity: 0.8;">${d.description}</span><br/>` : ''}
                  <span style="font-size: 10px; opacity: 0.7;">
                    ${d.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>`)
          .style('left', (event.clientX + 15) + 'px')
          .style('top', (event.clientY - 15) + 'px');
      })
      .on('mousemove', function(event) {
        tooltip
          .style('left', (event.clientX + 15) + 'px')
          .style('top', (event.clientY - 15) + 'px');
      })
      .on('mouseout', function() {
        d3.select(this)
          .transition()
          .duration(200)
          .attr('r', 5);
        
        tooltip.style('opacity', 0);
      })
      .transition()
      .duration(600)
      .delay((d, i) => i * 50)
      .attr('r', 5);

    // Add area fill under the line
    const area = d3.area()
      .x(d => x(d.date))
      .y0(height)
      .y1(d => y(d.balance))
      .curve(d3.curveLinear);

    const gradient = svg.append('defs')
      .append('linearGradient')
      .attr('id', 'area-gradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#6366F1')
      .attr('stop-opacity', 0.3);

    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#6366F1')
      .attr('stop-opacity', 0);

    svg.append('path')
      .datum(dataPoints)
      .attr('fill', 'url(#area-gradient)')
      .attr('d', area)
      .style('opacity', 0)
      .transition()
      .duration(1000)
      .style('opacity', 1);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-indigo-600" size={24} />
          <h3 className="text-xl font-bold text-slate-900">Goals Progress Over Time</h3>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-slate-600 font-medium">Added</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm text-slate-600 font-medium">Withdrawn</span>
          </div>
        </div>
      </div>

      {goals && goals.length > 0 && goals.some(g => g.transactions && g.transactions.length > 0) ? (
        <div>
          <div ref={chartRef} className="w-full"></div>
          
          {/* Summary */}
          <div className="mt-6 pt-6 border-t border-slate-200">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                <p className="text-sm text-slate-600 font-medium mb-1">Total Balance</p>
                <p className="text-2xl font-bold text-indigo-600">₹{totalBalance.toLocaleString('en-IN')}</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                <p className="text-sm text-slate-600 font-medium mb-1">Active Goals</p>
                <p className="text-2xl font-bold text-green-600">{goals.filter(g => g.status === 'active').length}</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                <p className="text-sm text-slate-600 font-medium mb-1">Total Transactions</p>
                <p className="text-2xl font-bold text-purple-600">
                  {goals.reduce((sum, g) => sum + (g.transactions?.length || 0), 0)}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16">
          <Target className="mx-auto text-slate-300 mb-4" size={64} />
          <h4 className="text-lg font-semibold text-slate-900 mb-2">No goal transactions yet</h4>
          <p className="text-slate-500">Start adding money to your goals to see the progress chart</p>
        </div>
      )}
    </div>
  );
};

export default GoalProgressChart;