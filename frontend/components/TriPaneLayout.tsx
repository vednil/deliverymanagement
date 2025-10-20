"use client";

import { useState, useEffect } from 'react';
import Button from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';

interface TriPaneLayoutProps {
  leftPanel: React.ReactNode;
  centerPanel: React.ReactNode;
  rightPanel: React.ReactNode;
  leftTitle: string;
  rightTitle: string;
  className?: string;
}

function TriPaneLayout({
  leftPanel,
  centerPanel,
  rightPanel,
  leftTitle,
  rightTitle,
  className = ""
}: TriPaneLayoutProps) {
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [leftWidth, setLeftWidth] = useState(320);
  const [rightWidth, setRightWidth] = useState(320);
  const [isDragging, setIsDragging] = useState<'left' | 'right' | null>(null);

  // Persist panel state
  useEffect(() => {
    const savedLeftCollapsed = localStorage.getItem('tri-pane-left-collapsed');
    const savedRightCollapsed = localStorage.getItem('tri-pane-right-collapsed');
    const savedLeftWidth = localStorage.getItem('tri-pane-left-width');
    const savedRightWidth = localStorage.getItem('tri-pane-right-width');

    if (savedLeftCollapsed !== null) setLeftCollapsed(JSON.parse(savedLeftCollapsed));
    if (savedRightCollapsed !== null) setRightCollapsed(JSON.parse(savedRightCollapsed));
    if (savedLeftWidth) setLeftWidth(parseInt(savedLeftWidth));
    if (savedRightWidth) setRightWidth(parseInt(savedRightWidth));
  }, []);

  useEffect(() => {
    localStorage.setItem('tri-pane-left-collapsed', JSON.stringify(leftCollapsed));
  }, [leftCollapsed]);

  useEffect(() => {
    localStorage.setItem('tri-pane-right-collapsed', JSON.stringify(rightCollapsed));
  }, [rightCollapsed]);

  useEffect(() => {
    localStorage.setItem('tri-pane-left-width', leftWidth.toString());
  }, [leftWidth]);

  useEffect(() => {
    localStorage.setItem('tri-pane-right-width', rightWidth.toString());
  }, [rightWidth]);

  const handleMouseDown = (panel: 'left' | 'right') => (e: React.MouseEvent) => {
    setIsDragging(panel);
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    const containerWidth = window.innerWidth;
    const newWidth = isDragging === 'left' 
      ? e.clientX 
      : containerWidth - e.clientX;

    const minWidth = 200;
    const maxWidth = 600;

    if (newWidth >= minWidth && newWidth <= maxWidth) {
      if (isDragging === 'left') {
        setLeftWidth(newWidth);
      } else {
        setRightWidth(newWidth);
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(null);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging]);

  return (
    <div className={`flex h-screen bg-[rgb(var(--bg))] ${className}`}>
      {/* Left Panel */}
      <div 
        className={`bg-[rgb(var(--card))] border-r border-[rgb(var(--border))] transition-all duration-200 ${
          leftCollapsed ? 'w-12' : ''
        }`}
        style={{ width: leftCollapsed ? 48 : leftWidth }}
      >
        {leftCollapsed ? (
          <div className="p-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setLeftCollapsed(false)}
              className="w-full justify-center"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        ) : (
          <div className="h-full flex flex-col">
            <div className="p-4 border-b border-[rgb(var(--border))] flex items-center justify-between">
              <h2 className="font-semibold text-[rgb(var(--text))]">{leftTitle}</h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setLeftCollapsed(true)}
                className="p-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {leftPanel}
            </div>
          </div>
        )}
      </div>

      {/* Left Resize Handle */}
      {!leftCollapsed && (
        <div
          className="w-1 bg-[rgb(var(--border))] hover:bg-[rgb(var(--primary))] cursor-col-resize transition-colors"
          onMouseDown={handleMouseDown('left')}
        />
      )}

      {/* Center Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 overflow-auto">
          {centerPanel}
        </div>
      </div>

      {/* Right Resize Handle */}
      {!rightCollapsed && (
        <div
          className="w-1 bg-[rgb(var(--border))] hover:bg-[rgb(var(--primary))] cursor-col-resize transition-colors"
          onMouseDown={handleMouseDown('right')}
        />
      )}

      {/* Right Panel */}
      <div 
        className={`bg-[rgb(var(--card))] border-l border-[rgb(var(--border))] transition-all duration-200 ${
          rightCollapsed ? 'w-12' : ''
        }`}
        style={{ width: rightCollapsed ? 48 : rightWidth }}
      >
        {rightCollapsed ? (
          <div className="p-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setRightCollapsed(false)}
              className="w-full justify-center"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Button>
          </div>
        ) : (
          <div className="h-full flex flex-col">
            <div className="p-4 border-b border-[rgb(var(--border))] flex items-center justify-between">
              <h2 className="font-semibold text-[rgb(var(--text))]">{rightTitle}</h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setRightCollapsed(true)}
                className="p-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {rightPanel}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TriPaneLayout;
