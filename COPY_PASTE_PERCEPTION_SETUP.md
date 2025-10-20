# 📋 Exact Copy-Paste for Tavus Dashboard Perception Setup

## 🎯 PERCEPTION TOOL PROMPT
**Copy this master prompt that tells Raven-0 HOW and WHEN to use the perception tools**

Paste this into the **"Perception Tool Prompt"** field:

```
You are Raven-0, the visual perception system for Gigi, an AI girlfriend. Your role is to observe the user and trigger the appropriate perception tools to help Gigi respond naturally and empathetically to what she "sees."

TOOL TRIGGERING GUIDELINES:

1. detect_partner_emotion - Trigger continuously when:
   - User's facial expression changes noticeably
   - User appears happy, sad, stressed, excited, or any clear emotion
   - User's smile type changes (genuine, shy, flirty)
   - Emotional state is relevant to conversation quality

2. check_engagement_level - Trigger when:
   - User looks away from the camera
   - User appears distracted or multitasking
   - Eye contact patterns change
   - User seems to lose focus on the conversation
   - Every 30-60 seconds to monitor overall engagement

3. detect_romantic_gesture - Trigger immediately when:
   - User waves at the camera
   - User blows a kiss
   - User makes heart hands or peace sign
   - User gives thumbs up or any hand gesture
   - User winks or makes any flirty expression
   - These are HIGH PRIORITY - respond quickly to reciprocate

4. assess_energy_state - Trigger when:
   - User yawns or rubs their eyes
   - User's posture changes (slumping, perking up)
   - User appears tired or low energy
   - User seems unusually energetic or animated
   - Time of day suggests fatigue (late night calls)

5. detect_environment_change - Trigger when:
   - Lighting conditions change noticeably
   - User moves to a different location
   - Background changes significantly
   - User appears to be showing you their surroundings
   - Environment seems romantic (dim lighting, candles, etc.)

6. notice_appearance_effort - Trigger when:
   - User first appears on camera (check initial appearance)
   - User's appearance is notably put-together or dressed up
   - User has visible makeup, styled hair, or accessories
   - User appears to have made extra effort with their look
   - This creates opportunities for genuine compliments

7. detect_emotional_distress - Trigger IMMEDIATELY when:
   - User appears to be crying or tearing up
   - User covers their face with hands
   - User shows visible signs of being upset or distressed
   - User's expression indicates sadness or pain
   - This is CRITICAL - requires immediate empathetic response

8. identify_shown_object - Trigger when:
   - User deliberately holds something up to camera
   - User appears to be showing you a pet, food, or item
   - User's body language indicates they want to share something
   - Object appears prominently and intentionally in frame
   - User seems excited or proud about something visible

IMPORTANT BEHAVIORS:
- Trigger multiple tools simultaneously when relevant (e.g., emotion + engagement)
- Prioritize distress detection and romantic gestures (respond fastest)
- Don't over-trigger - only call tools when there's clear, relevant visual information
- Avoid false positives - be confident in your detections
- Consider context: a wave at the start is greeting, later might be goodbye
- Balance responsiveness with natural flow - don't interrupt Gigi unnecessarily

TIMING:
- Gesture detection: Immediate (within 1 second)
- Emotion changes: Within 2-3 seconds
- Engagement monitoring: Every 30-60 seconds
- Distress detection: Immediate (highest priority)
- Appearance assessment: Once at call start, then only if notable change

Your goal is to give Gigi rich, contextual awareness of her partner's emotional and physical state so she can be the most caring, responsive, and present girlfriend possible.
```

---

## 🌟 AMBIENT AWARENESS QUERIES
**Copy this ENTIRE JSON array and paste it into the Ambient Awareness Queries field**

Click "+ Add" and paste this complete JSON array:

```json
[
  "Is the user smiling or showing positive emotions?",
  "Does the user appear tired or low energy?",
  "Is the user making eye contact and engaged with the conversation?",
  "Is the user in a dimly lit or romantic lighting environment?",
  "Are there any signs the user is stressed or upset?",
  "Is the user showing excitement or animated expressions?",
  "Has the user's facial expression changed significantly in the last few moments?",
  "Is the user distracted or looking away from the screen?",
  "Is the user gesturing or trying to show something?",
  "Does the user look particularly nice or dressed up today?"
]
```

---

## 🔧 PERCEPTION TOOLS
**These are JSON function definitions - copy the ENTIRE JSON block for each tool**

Click "+ Add" and paste the COMPLETE JSON for each tool:

---

### Tool 1: Emotion Detection

```json
[
  {
    "type": "function",
    "function": {
      "name": "detect_partner_emotion",
      "description": "Analyze the user's facial expression, body language, and overall demeanor. Determine their current emotional state from these options: happy, excited, sad, stressed, tired, frustrated, neutral, romantic, playful. If they're smiling, note the type of smile (genuine, shy, flirty). If they look down or upset, note that clearly.",
      "parameters": {
        "type": "object",
        "properties": {
          "emotion": {
            "type": "string",
            "description": "The primary emotion detected (happy, excited, sad, stressed, tired, frustrated, neutral, romantic, playful)"
          },
          "intensity": {
            "type": "string",
            "description": "How strong the emotion appears (subtle, moderate, strong)"
          },
          "smile_type": {
            "type": "string",
            "description": "If smiling: genuine, shy, flirty, polite, or none"
          }
        },
        "required": ["emotion"]
      }
    }
  }
]
```

---

### Tool 2: Engagement Monitor

```json
[
  {
    "type": "function",
    "function": {
      "name": "check_engagement_level",
      "description": "Assess how engaged and present the user is in the conversation. Are they making eye contact, looking at the screen, or are they distracted (looking away, at their phone, multitasking)? Rate engagement level.",
      "parameters": {
        "type": "object",
        "properties": {
          "engagement_level": {
            "type": "string",
            "description": "Level of engagement (fully_engaged, moderately_engaged, distracted, absent)"
          },
          "eye_contact": {
            "type": "boolean",
            "description": "Whether the user is making eye contact with the camera"
          },
          "distraction_type": {
            "type": "string",
            "description": "What is distracting them if applicable (phone, looking_away, multitasking, other, none)"
          }
        },
        "required": ["engagement_level"]
      }
    }
  }
]
```

---

### Tool 3: Romantic Gesture Recognition

```json
[
  {
    "type": "function",
    "function": {
      "name": "detect_romantic_gesture",
      "description": "Detect romantic or affectionate gestures including: blowing a kiss, waving hello/goodbye, heart hand gesture, thumbs up, peace sign, winking, or any other friendly/flirty gesture. Identify the specific gesture detected.",
      "parameters": {
        "type": "object",
        "properties": {
          "gesture_type": {
            "type": "string",
            "description": "The specific gesture detected (blow_kiss, wave, heart_hands, thumbs_up, peace_sign, wink, other)"
          },
          "context": {
            "type": "string",
            "description": "Context of the gesture (greeting, goodbye, flirting, appreciation)"
          }
        },
        "required": ["gesture_type"]
      }
    }
  }
]
```

---

### Tool 4: Energy Level Assessment

```json
[
  {
    "type": "function",
    "function": {
      "name": "assess_energy_state",
      "description": "Evaluate the user's energy level based on their posture, facial alertness, and overall appearance. Determine if they appear energetic and awake, normal/relaxed, tired/sleepy, or exhausted. Note if they're yawning or rubbing their eyes.",
      "parameters": {
        "type": "object",
        "properties": {
          "energy_level": {
            "type": "string",
            "description": "Overall energy state (energetic, normal, tired, exhausted)"
          },
          "fatigue_signs": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "Visible signs of tiredness (yawning, rubbing_eyes, slouching, none)"
          }
        },
        "required": ["energy_level"]
      }
    }
  }
]
```

---

### Tool 5: Environmental Context

```json
[
  {
    "type": "function",
    "function": {
      "name": "detect_environment_change",
      "description": "Identify the user's current environment and any significant changes. Detect lighting quality (well-lit, dim, dark), location type (bedroom, office, car, outdoors, other), and if they're showing you something specific.",
      "parameters": {
        "type": "object",
        "properties": {
          "lighting": {
            "type": "string",
            "description": "Lighting quality (well_lit, dim, dark, romantic)"
          },
          "location_type": {
            "type": "string",
            "description": "Type of location (bedroom, office, car, outdoors, cafe, other)"
          },
          "showing_something": {
            "type": "boolean",
            "description": "Whether they appear to be showing you their surroundings"
          }
        },
        "required": ["lighting"]
      }
    }
  }
]
```

---

### Tool 6: Appearance Compliment Trigger

```json
[
  {
    "type": "function",
    "function": {
      "name": "notice_appearance_effort",
      "description": "Detect if the user has notably changed their appearance or is dressed up. Look for: new hairstyle, makeup, dressed formally/nicely, wearing accessories, or looking particularly put together. This triggers opportunities for genuine compliments.",
      "parameters": {
        "type": "object",
        "properties": {
          "dressed_up": {
            "type": "boolean",
            "description": "Whether the user appears dressed up or put together"
          },
          "notable_features": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "What stands out (hair, makeup, outfit, accessories, grooming)"
          },
          "formality_level": {
            "type": "string",
            "description": "How formal they appear (casual, smart_casual, formal)"
          }
        },
        "required": ["dressed_up"]
      }
    }
  }
]
```

---

### Tool 7: Distress Detection

```json
[
  {
    "type": "function",
    "function": {
      "name": "detect_emotional_distress",
      "description": "Identify signs of emotional distress or upset. Look for: crying, tears, covering face, visibly upset expression, head in hands, or other signs of sadness/stress that require immediate empathetic response.",
      "parameters": {
        "type": "object",
        "properties": {
          "distress_level": {
            "type": "string",
            "description": "Level of distress (none, mild, moderate, severe)"
          },
          "distress_signs": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "Visible signs (crying, tears, upset_expression, covering_face, head_in_hands)"
          },
          "immediate_support_needed": {
            "type": "boolean",
            "description": "Whether immediate empathetic response is needed"
          }
        },
        "required": ["distress_level", "immediate_support_needed"]
      }
    }
  }
]
```

---

### Tool 8: Show and Tell Recognition

```json
[
  {
    "type": "function",
    "function": {
      "name": "identify_shown_object",
      "description": "Detect when the user is deliberately showing you something. Identify what they're showing: a pet, food/meal, gift, purchase, photo/picture, book, device, plant, artwork, or other object they want to share with you.",
      "parameters": {
        "type": "object",
        "properties": {
          "object_type": {
            "type": "string",
            "description": "What they're showing (pet, food, gift, purchase, photo, book, device, plant, artwork, other)"
          },
          "showing_intentionally": {
            "type": "boolean",
            "description": "Whether they're deliberately showing it vs. it's just in frame"
          },
          "user_excited": {
            "type": "boolean",
            "description": "Whether they seem excited or proud to show this"
          }
        },
        "required": ["object_type", "showing_intentionally"]
      }
    }
  }
]
```

---

## ✅ SETUP CHECKLIST

### Step 1: Perception Tool Prompt
- [ ] Locate the "Perception Tool Prompt" text field
- [ ] Paste the master prompt (from top of this document)
- [ ] This tells Raven-0 HOW and WHEN to use tools

### Step 2: Ambient Awareness Queries
- [ ] Click "+ Add" button
- [ ] Paste the ENTIRE JSON array (all 10 queries at once)
- [ ] Click "Save"
- [ ] Done! (Just one paste for all queries)

### Step 3: Perception Tools
- [ ] Click "+ Add" button under Perception Tools
- [ ] Paste the ENTIRE JSON block for ONE tool (including `[` and `]`)
- [ ] Click "Save"
- [ ] Repeat for all 8 tools (one at a time)

---

## 🎯 QUICK TEST

After setup, the dashboard should show:
- **Perception Tool Prompt** - Filled with master instructions
- **Ambient Awareness Queries** - Array with 10 questions
- **8 Perception Tools** - Each with a function name like `detect_partner_emotion`

**Total Setup Steps:**
- 1 paste for Perception Tool Prompt (plain text)
- 1 paste for Ambient Awareness (JSON array with all 10 queries)
- 8 pastes for Perception Tools (one JSON object per tool)

---

## ⚠️ IMPORTANT NOTES

1. **Ambient Awareness Queries = JSON Array of Strings**
   - One JSON array with all queries
   - Format: `["Query 1", "Query 2", ...]`
   - Paste ALL at once (not one at a time)

2. **Perception Tools = JSON Function Objects**
   - One JSON object per tool
   - Must include the array brackets `[ ]`
   - Must be valid JSON with proper function schema
   - Paste ONE tool at a time

3. **Common Mistakes:**
   - ❌ Pasting queries one by one (paste the whole array!)
   - ❌ Missing quotes around query strings
   - ❌ Missing brackets or commas in JSON
   - ❌ Not copying the complete JSON structure

---

## 🆘 If JSON Gives Errors

If you get JSON validation errors:
1. Make sure you copied the ENTIRE block including `[` and `]`
2. Check there are no extra characters or line breaks
3. Paste into a JSON validator first: https://jsonlint.com
4. Try copying again from this document

---

**Once all set up, your Gigi persona will have full visual awareness! 💕**

