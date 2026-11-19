"use client";

import { useState, useEffect, useRef } from "react";
import { getProjects } from "@/lib/content/registry";
import { getCommand, getVisibleCommands, TerminalContext } from "@/lib/terminal/commands";
import { Project } from "@/types/content";

export default function Terminal() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string[]>([
    "CHEESIDIBBL SYSTEM v1.0.0",
    "Type 'help' for available commands.",
    "",
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [projects, setProjects] = useState<Project[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getProjects().then(setProjects);
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    // Auto-scroll to bottom
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  const handleCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    // Add to history
    const newHistory = [...history, trimmedCmd];
    setHistory(newHistory);
    setHistoryIndex(newHistory.length);

    // Add command to output
    setOutput((prev) => [...prev, `$ ${trimmedCmd}`]);

    // Process command
    const [commandName, ...args] = trimmedCmd.split(" ");
    const command = getCommand(commandName);

    if (command) {
      const context: TerminalContext = {
        projects,
        history: newHistory,
        addToHistory: (cmd: string) => {
          setHistory((prev) => [...prev, cmd]);
        },
      };

      try {
        const result = await command.handler(args, context);
        
        if (result === "__CLEAR__") {
          setOutput([]);
        } else {
          setOutput((prev) => [...prev, result]);
        }
      } catch (error) {
        setOutput((prev) => [...prev, `Error: ${error instanceof Error ? error.message : "Unknown error"}`]);
      }
    } else {
      setOutput((prev) => [...prev, `Command not found: ${commandName}. Type 'help' for available commands.`]);
    }

    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex > 0) {
        setHistoryIndex(historyIndex - 1);
        setInput(history[historyIndex - 1]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        setHistoryIndex(historyIndex + 1);
        setInput(history[historyIndex + 1]);
      } else {
        setHistoryIndex(history.length);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      // Simple autocomplete
      const visibleCommands = getVisibleCommands();
      const match = visibleCommands.find(cmd => cmd.name.startsWith(input.toLowerCase()));
      if (match) {
        setInput(match.name);
      }
    }
  };

  return (
    <div className="min-h-[70vh] bg-black text-green-500 font-mono p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">TERMINAL</h1>
          <button
            onClick={() => setOutput([])}
            className="text-xs bg-zinc-800 hover:bg-zinc-700 px-3 py-1 rounded transition-colors"
          >
            Clear
          </button>
        </div>

        <div
          ref={outputRef}
          className="bg-zinc-900 border border-zinc-700 rounded-lg p-4 mb-4 h-96 overflow-y-auto"
        >
          {output.map((line, index) => (
            <div key={index} className="mb-1 whitespace-pre-wrap break-words">
              {line}
            </div>
          ))}
        </div>

        <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-lg p-4">
          <span className="mr-2">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-green-500 placeholder-zinc-600"
            placeholder="Type a command..."
            autoComplete="off"
            autoFocus
          />
        </div>

        <div className="mt-4 text-xs text-zinc-500">
          <p>Tip: Use Tab for autocomplete, Arrow Up/Down for command history</p>
        </div>
      </div>
    </div>
  );
}
