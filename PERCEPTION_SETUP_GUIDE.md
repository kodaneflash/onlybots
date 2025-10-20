# Tavus Perception Setup Guide

## Overview
This guide will help you set up perception tools and interactions for your new Tavus.io account after recloning your repository.

## 🎯 What You Need to Configure in Tavus Dashboard

### 1. **Perception Model Selection**
- Navigate to your Persona settings in Tavus Dashboard
- Set **Perception Model** to: **`Raven-0`**
- This is the vision model that enables seeing and responding to the environment

### 2. **Perception Tools Setup**

Perception tools allow your AI to detect and respond to visual cues. Here are recommended tools:

#### Example Tool 1: ID Card Detection
```
Tool Name: notify_if_id_shown
Tool Prompt: Detect if the user is showing an ID card, driver's license, or any government-issued identification document. Extract visible information like date of birth if readable.
```

#### Example Tool 2: Emotion Detection
```
Tool Name: detect_user_emotion
Tool Prompt: Analyze the user's facial expression and body language to determine their emotional state (happy, sad, frustrated, confused, neutral).
```

#### Example Tool 3: Gesture Recognition
```
Tool Name: detect_hand_gesture
Tool Prompt: Identify specific hand gestures like thumbs up, waving, pointing, or peace sign.
```

#### Example Tool 4: Object Detection
```
Tool Name: detect_product_shown
Tool Prompt: Detect if the user is showing a physical product or item to the camera. Identify what type of item it is.
```

### 3. **Ambient Awareness Queries**

Ambient awareness allows continuous monitoring of the visual context:

```
Query 1: Is the user's face clearly visible and well-lit?
Query 2: Is the user appearing distracted or looking away from the screen?
Query 3: Are there multiple people visible in the frame?
Query 4: Is the user's environment professional (office/home office) or casual?
```

## 🔧 Technical Integration

### Environment Variables

Ensure your `.env.local` file has:

```bash
# Tavus API Credentials
TAVUS_API_KEY=your_new_api_key_here
TAVUS_PERSONA_ID=your_persona_id_here
TAVUS_REPLICA_ID=your_replica_id_here

# App Configuration
NEXT_PUBLIC_APP_NAME="Your App Name"
NEXT_PUBLIC_APP_URL=http://localhost:3000  # or your production URL
```

### Webhook Configuration

Your webhook endpoint for perception events:
```
https://yourdomain.com/api/webhooks/tavus
```

When creating conversations, this is automatically set using the `callbackUrl` parameter.

## 📊 Perception Event Flow

### 1. **Perception Tool Call Event**
When a perception tool is triggered:

```typescript
{
  "message_type": "conversation",
  "event_type": "conversation.perception_tool_call",
  "conversation_id": "c123456",
  "properties": {
    "name": "notify_if_id_shown",
    "arguments": {
      "date_of_birth": "1990-01-01"
    },
    "frames": [
      "base64_encoded_frame_data"
    ]
  }
}
```

### 2. **Perception Analysis Event**
General visual analysis results:

```typescript
{
  "event_type": "application.perception_analysis",
  "message_type": "application",
  "properties": {
    "replica_id": "rep_xxx",
    "analysis": "User is smiling and appears engaged..."
  }
}
```

## 🚀 How to Use Perception in Your App

### Creating a Conversation with Perception

Your existing `createConversation` function already supports this. The persona you configure in Tavus Dashboard will automatically use its perception settings.

```typescript
const { conversationUrl, conversationId } = await createConversation({
  userId: "user_123",
  withMemories: true,
  conversationName: "Support Call with Perception",
  conversationalContext: "You are a helpful support agent. If you see the user showing an ID, acknowledge it politely and verify their identity.",
  callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/tavus`
});
```

### Handling Perception Events in Your Webhook

Your webhook handler is already set up! The perception events will be logged and can trigger custom logic:

```typescript
// In /api/webhooks/tavus/route.ts
async function handlePerceptionToolCall(event: ConversationPerceptionToolCallEvent) {
  const { name, arguments: args, frames } = event.properties;
  
  // Example: Handle ID shown
  if (name === 'notify_if_id_shown') {
    // TODO: Verify user identity
    // TODO: Update database with verification status
    // TODO: Send notification to admin
  }
  
  // Example: Handle emotion detection
  if (name === 'detect_user_emotion') {
    // TODO: Log user sentiment
    // TODO: Adjust conversation tone based on emotion
  }
}
```

## 📝 Step-by-Step Setup Checklist

- [ ] 1. Log into your new Tavus.io account
- [ ] 2. Navigate to **Personas** section
- [ ] 3. Select or create a persona
- [ ] 4. Scroll to **Perception Model** section
- [ ] 5. Select **Raven-0** as the perception model
- [ ] 6. Add **Perception Tools** (click "+ Add")
  - [ ] Add tool name and prompt for each tool
  - [ ] Save each tool
- [ ] 7. Add **Ambient Awareness Queries** (click "+ Add")
  - [ ] Add each awareness query
  - [ ] Save queries
- [ ] 8. Copy your **Persona ID** and **Replica ID**
- [ ] 9. Update your `.env.local` file with new credentials
- [ ] 10. Test a conversation to verify perception is working

## 🧪 Testing Perception

### Quick Test:
1. Start a conversation using your app
2. Show your ID card to the camera (if you configured the ID detection tool)
3. Check your server logs for perception tool call events
4. Make hand gestures if you configured gesture detection
5. Change your facial expressions to test emotion detection

### Expected Console Output:
```
👁️🔧 Perception tool call in conversation c123456
   Tool: notify_if_id_shown
   Visual data: [base64 frames]
   Analysis: ID card detected with DOB...
```

## 🔗 Useful Tavus API Endpoints

All these are already implemented in your `lib/tavus.ts`:

- `createConversation()` - Start a new conversation
- `getConversation(conversationId)` - Get conversation details
- `endConversation(conversationId)` - End an active conversation
- `deleteConversation(conversationId)` - Delete conversation data

## 💡 Best Practices

1. **Privacy**: Always inform users when perception/visual analysis is active
2. **Tool Prompts**: Be specific and clear in your perception tool prompts
3. **Webhook Security**: Verify webhook signatures in production
4. **Error Handling**: Perception might fail in low light or poor network conditions
5. **Performance**: Limit the number of active perception tools to essential ones

## 📚 Additional Resources

- [Tavus Perception Documentation](https://docs.tavus.io/sections/event-schemas/conversation-perception-tool-call)
- [Interactions Protocol](https://docs.tavus.io/sections/conversational-video-interface/interactions-protocol)
- [Raven Perception Model](https://docs.tavus.io/sections/conversational-video-interface/persona#perception-model)

## 🐛 Troubleshooting

### Perception tools not triggering?
- Ensure Raven-0 is selected as perception model
- Check that tools are properly saved in the persona
- Verify webhook URL is reachable
- Check server logs for incoming webhook events

### No perception events in logs?
- Confirm TAVUS_PERSONA_ID matches the persona with perception enabled
- Ensure callbackUrl is set when creating conversations
- Check that your webhook endpoint is publicly accessible

### Visual data not clear?
- Ensure good lighting during the call
- Ask user to move closer to camera
- Check camera resolution settings

