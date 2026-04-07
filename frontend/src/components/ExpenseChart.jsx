import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { PieChart, BarChart3 } from 'lucide-react';

const ExpenseChart = ({ categoryData }) => {
  const pieRef = useRef();
  const barRef = useRef();

  useEffect(() => {
    if (Object.keys(categoryData).length > 0) {
      drawPieChart();
      drawBarChart();
    }
    
    return () => {
      d3.selectAll('.chart-tooltip').remove();
    };
  }, [categoryData]);

  const drawPieChart = () => {
    d3.select(pieRef.current).selectAll('*').remove();

    const containerWidth = pieRef.current.offsetWidth;
    const width = Math.min(containerWidth, 500);
    const height = 400;
    const radius = Math.min(width, height) / 2 - 20;

    const svg = d3.select(pieRef.current)
      .append('svg')
      .attr('width', '100%')
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('preserveAspectRatio', 'xMidYMid meet')
      .append('g')
      .attr('transform', `translate(${width / 2}, ${height / 2})`);

    const color = d3.scaleOrdinal()
      .range(['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#EF4444']);

    const pie = d3.pie()
      .value(d => d[1])
      .sort(null);
    
    const arc = d3.arc()
      .innerRadius(0)
      .outerRadius(radius);

    const data = Object.entries(categoryData);

    const tooltip = d3.select('body')
      .append('div')
      .attr('class', 'chart-tooltip')
      .style('position', 'fixed')
      .style('background', 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)')
      .style('color', 'white')
      .style('padding', '12px 16px')
      .style('border-radius', '12px')
      .style('font-size', '14px')
      .style('font-weight', '600')
      .style('pointer-events', 'none')
      .style('opacity', 0)
      .style('z-index', 10000)
      .style('box-shadow', '0 10px 25px rgba(0,0,0,0.3)')
      .style('backdrop-filter', 'blur(10px)');

    const arcs = svg.selectAll('.arc')
      .data(pie(data))
      .enter()
      .append('g')
      .attr('class', 'arc');

    arcs.append('path')
      .attr('d', arc)
      .attr('fill', (d, i) => color(i))
      .attr('stroke', 'white')
      .style('stroke-width', '3px')
      .style('cursor', 'pointer')
      .on('mouseover', function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .style('opacity', 0.8)
          .attr('transform', 'scale(1.05)');
        
        const percentage = ((d.data[1] / d3.sum(data, d => d[1])) * 100).toFixed(1);
        
        tooltip
          .style('opacity', 1)
          .html(`<div style="text-align: center;">
                  <strong style="font-size: 16px;">${d.data[0]}</strong><br/>
                  <span style="font-size: 18px;">₹${d.data[1].toLocaleString('en-IN')}</span><br/>
                  <span style="font-size: 12px; opacity: 0.9;">${percentage}% of total</span>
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
          .style('opacity', 1)
          .attr('transform', 'scale(1)');
        
        tooltip.style('opacity', 0);
      });

    arcs.filter(d => {
      const percentage = (d.data[1] / d3.sum(data, d => d[1])) * 100;
      return percentage > 10;
    })
    .append('text')
      .attr('transform', d => `translate(${arc.centroid(d)})`)
      .attr('text-anchor', 'middle')
      .style('font-size', '13px')
      .style('font-weight', '700')
      .style('fill', 'white')
      .style('text-shadow', '0 2px 4px rgba(0,0,0,0.3)')
      .style('pointer-events', 'none')
      .text(d => d.data[0]);
  };

  const drawBarChart = () => {
    d3.select(barRef.current).selectAll('*').remove();

    const containerWidth = barRef.current.offsetWidth;
    const margin = { top: 20, right: 30, bottom: 70, left: 80 };
    const width = containerWidth - margin.left - margin.right;
    const height = 350 - margin.top - margin.bottom;

    const svg = d3.select(barRef.current)
      .append('svg')
      .attr('width', '100%')
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left}, ${margin.top})`);

    const data = Object.entries(categoryData);

    const x = d3.scaleBand()
      .range([0, width])
      .domain(data.map(d => d[0]))
      .padding(0.3);

    const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => d[1]) * 1.1])
      .range([height, 0]);

    const tooltip = d3.select('body')
      .append('div')
      .attr('class', 'chart-tooltip')
      .style('position', 'fixed')
      .style('background', 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)')
      .style('color', 'white')
      .style('padding', '12px 16px')
      .style('border-radius', '12px')
      .style('font-size', '14px')
      .style('font-weight', '600')
      .style('pointer-events', 'none')
      .style('opacity', 0)
      .style('z-index', 10000)
      .style('box-shadow', '0 10px 25px rgba(0,0,0,0.3)');

    svg.append('g')
      .attr('transform', `translate(0, ${height})`)
      .call(d3.axisBottom(x))
      .selectAll('text')
      .attr('transform', 'rotate(-45)')
      .style('text-anchor', 'end')
      .style('font-size', '12px')
      .style('font-weight', '600')
      .style('fill', '#475569');

    svg.append('g')
      .call(d3.axisLeft(y)
        .ticks(5)
        .tickFormat(d => '₹' + d.toLocaleString('en-IN')))
      .selectAll('text')
      .style('font-size', '12px')
      .style('font-weight', '500')
      .style('fill', '#475569');

    svg.append('g')
      .attr('class', 'grid')
      .call(d3.axisLeft(y)
        .ticks(5)
        .tickSize(-width)
        .tickFormat('')
      )
      .style('stroke', '#E2E8F0')
      .style('stroke-opacity', 0.7);

    const gradient = svg.append('defs')
      .append('linearGradient')
      .attr('id', 'bar-gradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#6366F1');

    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#8B5CF6');

    svg.selectAll('.bar')
      .data(data)
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', d => x(d[0]))
      .attr('y', height)
      .attr('width', x.bandwidth())
      .attr('height', 0)
      .attr('fill', 'url(#bar-gradient)')
      .attr('rx', 6)
      .style('cursor', 'pointer')
      .on('mouseover', function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr('opacity', 0.8);
        
        tooltip
          .style('opacity', 1)
          .html(`<div style="text-align: center;">
                  <strong style="font-size: 16px;">${d[0]}</strong><br/>
                  <span style="font-size: 18px;">₹${d[1].toLocaleString('en-IN')}</span>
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
          .attr('opacity', 1);
        
        tooltip.style('opacity', 0);
      })
      .transition()
      .duration(800)
      .delay((d, i) => i * 100)
      .attr('y', d => y(d[1]))
      .attr('height', d => height - y(d[1]));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 overflow-hidden">
        <div className="flex items-center gap-2 mb-6">
          <PieChart className="text-indigo-600" size={24} />
          <h3 className="text-xl font-bold text-slate-900">Category Distribution</h3>
        </div>
        {Object.keys(categoryData).length > 0 ? (
          <div>
            <div ref={pieRef} className="w-full"></div>
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(categoryData).map(([category, amount], index) => (
                  <div key={category} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ 
                        backgroundColor: ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#EF4444'][index % 7]
                      }}
                    ></div>
                    <span className="text-sm font-medium text-slate-700 truncate">
                      {category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <PieChart className="mx-auto text-slate-300 mb-3" size={48} />
            <p className="text-slate-500">No expense data yet</p>
          </div>
        )}
      </div>
      
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 overflow-hidden">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="text-indigo-600" size={24} />
          <h3 className="text-xl font-bold text-slate-900">Expense Breakdown</h3>
        </div>
        {Object.keys(categoryData).length > 0 ? (
          <div ref={barRef} className="w-full"></div>
        ) : (
          <div className="text-center py-12">
            <BarChart3 className="mx-auto text-slate-300 mb-3" size={48} />
            <p className="text-slate-500">No expense data yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseChart;