"""
Sentiment Analysis Dataset Generator
Generates a rich synthetic training dataset for sentiment classification.
"""

import random

POSITIVE_TEMPLATES = [
    "I love this product so much, it's amazing!",
    "Best experience ever! Highly recommend to everyone.",
    "This made my day, absolutely wonderful!",
    "So happy with the results, exceeded my expectations!",
    "Incredible quality and fantastic customer service!",
    "What a great day! Everything is going perfectly.",
    "I'm thrilled with this purchase, totally worth it!",
    "Amazing work, keep it up! Really impressed.",
    "This is the best thing I've ever bought!",
    "Feeling blessed and grateful for this opportunity.",
    "Absolutely love it! Can't stop using it.",
    "Perfect in every way, couldn't ask for more.",
    "Such a positive experience, will definitely come back!",
    "This app is a game changer! Love the features.",
    "Outstanding performance, really happy with results!",
    "Great quality, fast delivery, excellent service!",
    "I'm so impressed, this is truly remarkable!",
    "Wonderful experience from start to finish!",
    "This exceeded all my expectations, truly amazing!",
    "So glad I tried this, it's absolutely perfect!",
    "The team did an excellent job, very professional!",
    "Love the design, it looks stunning!",
    "Best purchase I've made this year, no regrets!",
    "Happiness overload! This is pure joy!",
    "Five stars! Would recommend to all my friends.",
    "Such an uplifting and inspiring experience!",
    "I can't believe how good this is, wow!",
    "My favorite product of all time, hands down!",
    "Exceptional quality, worth every single penny!",
    "This brings so much happiness to my life!",
    "Really enjoying this, it's super fun!",
    "Kudos to the team, fantastic effort!",
    "The best decision I ever made, so grateful!",
    "Loving every moment of this, truly special!",
    "Just perfect! Exactly what I was looking for.",
    "The quality is unmatched, truly premium!",
    "I'm a huge fan now, absolutely hooked!",
    "Brilliantly designed and beautifully executed!",
    "Pure excellence in every aspect!",
    "My experience has been nothing short of amazing!",
    "So good, I bought another one for my friend!",
    "This platform is incredible, love the UI!",
    "Feels like a dream come true, so thankful!",
    "What an awesome product, totally blown away!",
    "Everything about this is fantastic, no complaints!",
    "Really appreciate the effort put into this!",
    "Superb quality and attention to detail!",
    "Can't express how happy this makes me feel!",
    "A masterpiece! Truly one of a kind.",
    "This brand never disappoints, always excellent!",
]

NEGATIVE_TEMPLATES = [
    "This is terrible, worst experience ever!",
    "Completely disappointed with the quality.",
    "I hate this product, total waste of money!",
    "Awful customer service, never buying again.",
    "This ruined my day, absolutely horrible!",
    "The worst purchase I've ever made.",
    "So frustrated with this, nothing works properly!",
    "Terrible quality, broke after one day.",
    "I regret buying this, complete garbage!",
    "Horrible experience, would not recommend to anyone.",
    "This is a scam, don't buy it!",
    "Extremely disappointed, expected much better.",
    "So angry about this, total letdown!",
    "The product is defective and useless.",
    "Worst customer support I've ever dealt with!",
    "Disgusting quality, not worth a single cent.",
    "I'm so upset, this was a huge mistake!",
    "Nothing about this works, complete failure!",
    "Pathetic service, will never come back.",
    "Totally broken and unusable, want a refund!",
    "This is an absolute disaster, avoid at all costs!",
    "Fed up with the lies and false promises.",
    "The app keeps crashing, so annoying!",
    "Terrible design, impossible to use properly.",
    "Zero stars if I could, worst ever!",
    "I'm furious about the poor quality!",
    "Such a bad experience, very frustrating.",
    "The product arrived damaged and dirty.",
    "Overpriced garbage, don't waste your money!",
    "I feel cheated, this is not what was advertised.",
    "Absolutely dreadful, the worst I've seen!",
    "Customer service was rude and unhelpful.",
    "This project failed miserably, so disappointing!",
    "Wasted my time and money on this junk.",
    "Poorly made, falls apart easily.",
    "I'm never using this service again, ever!",
    "Unacceptable quality, truly shameful.",
    "So bad it's almost funny. Almost.",
    "Don't believe the hype, it's terrible!",
    "Nightmare experience from start to finish.",
    "The worst thing I've ever wasted money on.",
    "Broken promises and broken product.",
    "This app is buggy and slow, hate it!",
    "Deplorable quality, should be recalled!",
    "Utterly useless, throws errors all the time.",
    "A complete and utter disappointment.",
    "So bad, I want to warn everyone else!",
    "Horrendous experience, lost all trust.",
    "This does not work at all, returning it!",
    "The quality control is nonexistent here.",
]

NEUTRAL_TEMPLATES = [
    "The product is okay, nothing special.",
    "It works fine, does what it's supposed to do.",
    "Average experience, not bad but not great either.",
    "It's decent for the price point.",
    "No strong feelings about this product.",
    "The delivery was on time, product as expected.",
    "It's alright, meets basic requirements.",
    "Standard quality, nothing to complain about.",
    "Fairly average product overall.",
    "It does the job, that's about it.",
    "Neither impressed nor disappointed with this.",
    "The features are basic but functional.",
    "It's a regular product, nothing extraordinary.",
    "Meh, could be better but could be worse.",
    "Just a normal item, nothing noteworthy.",
    "The quality is acceptable for daily use.",
    "It's what you'd expect at this price.",
    "Ordinary product with standard features.",
    "Not particularly exciting but gets the work done.",
    "It's fine, I guess. Nothing remarkable.",
    "Average quality, average price, average experience.",
    "The service was adequate, met expectations.",
    "It's a standard product, no surprises.",
    "Works as described, but nothing more.",
    "Middle of the road, neither good nor bad.",
    "It functions properly, that's all I can say.",
    "Basic product that serves its purpose.",
    "Reasonably priced and reasonably made.",
    "The experience was unremarkable overall.",
    "It's an average option among many.",
    "Not the best, not the worst. Just okay.",
    "Typical quality for a product like this.",
    "The app works, nothing impressive though.",
    "Plain and simple, nothing to write home about.",
    "Adequate for what I needed it for.",
    "Just another product on the market.",
    "The performance is satisfactory, not outstanding.",
    "It meets the minimum requirements fine.",
    "Standard issue, does what it says.",
    "Neither love it nor hate it, it's neutral.",
]

POSITIVE_MODIFIERS = [
    "Really ", "Absolutely ", "Truly ", "Honestly ", "Without a doubt, ",
    "I must say, ", "Genuinely ", "Seriously, ", "Wow, ", "OMG ",
]

NEGATIVE_MODIFIERS = [
    "Unfortunately, ", "Sadly, ", "Honestly, ", "Seriously, ", "I can't believe ",
    "It's unbelievable how ", "I regret that ", "Shockingly, ", "Annoyingly, ",
]

SOCIAL_MEDIA_ADDITIONS = [
    " #love", " #hate", " #amazing", " #terrible", " #best", " #worst",
    " 😍", " 😢", " 🔥", " 💔", " ❤️", " 😡", " 👍", " 👎",
    " @brand", " @support", " RT", " lol", " smh", " tbh", " imo",
    " Check this out!", " Thoughts?", " Anyone else?", " Just saying.",
]


def generate_dataset(size=6000):
    """Generate a balanced synthetic sentiment dataset."""
    data = []
    per_class = size // 3

    for _ in range(per_class):
        text = random.choice(POSITIVE_TEMPLATES)
        if random.random() > 0.5:
            text = random.choice(POSITIVE_MODIFIERS) + text.lower()
        if random.random() > 0.6:
            text += random.choice(SOCIAL_MEDIA_ADDITIONS)
        data.append({"text": text, "sentiment": 4})

    for _ in range(per_class):
        text = random.choice(NEGATIVE_TEMPLATES)
        if random.random() > 0.5:
            text = random.choice(NEGATIVE_MODIFIERS) + text.lower()
        if random.random() > 0.6:
            text += random.choice(SOCIAL_MEDIA_ADDITIONS)
        data.append({"text": text, "sentiment": 0})

    for _ in range(per_class):
        text = random.choice(NEUTRAL_TEMPLATES)
        if random.random() > 0.6:
            text += random.choice(SOCIAL_MEDIA_ADDITIONS)
        data.append({"text": text, "sentiment": 2})

    random.shuffle(data)
    return data


if __name__ == "__main__":
    dataset = generate_dataset()
    print(f"Generated {len(dataset)} samples")
    for sample in dataset[:5]:
        print(sample)
