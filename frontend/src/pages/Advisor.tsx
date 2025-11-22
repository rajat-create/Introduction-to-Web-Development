import React, { useState } from 'react';
import { Send, MessageCircle, Lightbulb } from 'lucide-react';

interface ChatMessage {
  id: string;
  message: string;
  response: string;
  timestamp: string;
  suggestions?: string[];
}

const Advisor: React.FC = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      message: 'Hello! I\'m your AI financial advisor. How can I help you today?',
      response: 'I can help you with investment advice, budget planning, savings strategies, and answer any financial questions you have. What would you like to discuss?',
      timestamp: new Date().toISOString(),
      suggestions: [
        'How should I start investing?',
        'What\'s a good savings rate?',
        'How can I reduce my expenses?',
        'Tell me about diversification'
      ]
    }
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Simulate AI response
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      message: message,
      response: getAIResponse(message),
      timestamp: new Date().toISOString(),
      suggestions: getSuggestionsForMessage(message)
    };

    setMessages([...messages, newMessage]);
    setMessage('');
  };

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('invest')) {
      return "Based on your risk profile, I recommend starting with a diversified portfolio of low-cost index funds. Consider the 3-fund portfolio approach: Total Stock Market Index, International Stock Index, and Bond Index. Start with an amount you're comfortable with and increase it gradually as you learn more about investing.";
    } else if (lowerMessage.includes('save')) {
      return "Building an emergency fund should be your first priority - aim for 3-6 months of expenses. After that, consider automating your savings by setting up automatic transfers to a high-yield savings account right after you get paid. A good rule of thumb is to save at least 20% of your income.";
    } else if (lowerMessage.includes('budget') || lowerMessage.includes('expense')) {
      return "Creating a budget starts with tracking all your expenses for a month to understand where your money goes. Use the 50/30/20 rule as a guideline: 50% for needs, 30% for wants, and 20% for savings and debt repayment. Review and adjust your budget monthly as needed.";
    } else {
      return "That's a great question! To give you the most helpful advice, I'd need to understand your specific situation better. Could you tell me more about your financial goals, current income, and any particular concerns you have about your finances?";
    }
  };

  const getSuggestionsForMessage = (userMessage: string): string[] => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('invest')) {
      return [
        'What are index funds?',
        'How much should I invest monthly?',
        'What about risk management?',
        'Tell me about asset allocation'
      ];
    } else if (lowerMessage.includes('save')) {
      return [
        'Where should I keep emergency fund?',
        'How to automate savings?',
        'What about retirement savings?',
        'Should I pay debt or save?'
      ];
    } else {
      return [
        'Can you analyze my spending?',
        'What are good financial habits?',
        'How to improve credit score?',
        'Tell me about compound interest'
      ];
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Financial Advisor</h1>
        <p className="text-gray-600 mt-1">
          Get personalized financial advice powered by AI.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow flex flex-col h-[600px]">
        {/* Chat Header */}
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
              <MessageCircle className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">AI Advisor</h3>
              <p className="text-sm text-green-600">Online • Ready to help</p>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className="space-y-3">
              {/* User Message */}
              <div className="flex justify-end">
                <div className="max-w-lg bg-blue-600 text-white rounded-lg px-4 py-2">
                  <p className="text-sm">{msg.message}</p>
                  <p className="text-xs text-blue-200 mt-1">
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>

              {/* AI Response */}
              <div className="flex justify-start">
                <div className="max-w-lg">
                  <div className="bg-gray-100 text-gray-900 rounded-lg px-4 py-2">
                    <p className="text-sm whitespace-pre-wrap">{msg.response}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatTime(msg.timestamp)}
                    </p>
                  </div>
                  
                  {/* Suggestions */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {msg.suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => setMessage(suggestion)}
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                        >
                          <Lightbulb className="h-3 w-3 mr-1" />
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="border-t border-gray-200 px-6 py-4">
          <form onSubmit={handleSendMessage} className="flex space-x-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me anything about your finances..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="submit"
              disabled={!message.trim()}
              className="btn-primary px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
          <h4 className="font-medium text-gray-900 mb-2">Analyze Spending</h4>
          <p className="text-sm text-gray-600">Get insights on your spending patterns</p>
        </button>
        <button className="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
          <h4 className="font-medium text-gray-900 mb-2">Investment Planning</h4>
          <p className="text-sm text-gray-600">Create a personalized investment strategy</p>
        </button>
        <button className="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
          <h4 className="font-medium text-gray-900 mb-2">Debt Payoff</h4>
          <p className="text-sm text-gray-600">Strategies to become debt-free faster</p>
        </button>
      </div>
    </div>
  );
};

export default Advisor;