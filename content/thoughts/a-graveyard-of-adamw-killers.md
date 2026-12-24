---
title: a graveyard of adamw killers
date: 2026-12-25
summary: every year something claims to beat adamw, and every year everyone goes back to adamw. then muon showed up and kind of didn't die.
draft: false
---

![a timeline: sgd, adam in 2014, adamw in 2017, muon in 2024, moonlight in february 2025, kimi k2 in july 2025](fig:timeline.svg)

if you've trained a model in the last few years, you probably typed `AdamW`, copied a learning rate from someone else's repo and moved on with your life. same as everyone. it's the default, and nobody gets fired for using the default.

it's not like people didn't try to replace it. keller jordan, who made muon, describes the research as ["a graveyard of dead optimizers that claimed to beat AdamW"](https://kellerjordan.github.io/posts/muon/). a paper comes out, the chart looks great, and a year later everyone is still on adamw.

muon is the one that got out of the graveyard. a trillion parameter model was trained with it. so i went and read how we got here, and whether it's actually better or just better at marketing.

one thing before we start: i haven't run muon against adamw myself. this is me reading the papers and telling you what i think of them.

## it starts with a ball rolling downhill

training a model is one loop. check how wrong the model is, work out which way to nudge every weight so it's a bit less wrong, nudge, repeat a few hundred thousand times. the optimizer is the part that decides how to nudge.

the simplest one is sgd. take the direction, multiply it by a step size, go. there's also momentum, where you keep a running average of the recent directions, so you roll like a heavy ball and don't twitch at every bump. these ideas are decades old, and they still work.

the problem is that every weight gets the same step size. some directions are steep and some are nearly flat. pick a big step and you bounce around on the steep ones. pick a small step and you crawl on the flat ones till the heat death of the universe.

![sgd bounces between the steep walls of a valley, adam takes small steps on steep ground and bigger ones on flat ground](fig:ravine.svg)

## adam gives every weight its own step

[adam](https://arxiv.org/abs/1412.6980) came out in december 2014, and the idea is really neat. for every single weight, keep track of two things: which way it's been going lately, and how big its gradients usually are. then divide one by the other.

so a weight that keeps getting huge gradients calms down, and a weight that barely gets any takes a proper step. nobody has to tune a step size per weight, adam works it out as it goes. you pay in memory, because you're storing two extra numbers for every weight in the model.

it mostly just worked, without much fiddling. that's a big part of why it won, imo. people don't adopt the best thing, they adopt the thing that works the first time they run it.

## adamw is a bug fix

i love this part, because the most used optimizer in deep learning is basically a bug fix.

there's an old trick called weight decay: on every step, shrink all the weights a tiny bit, so none of them grow out of control. the usual way to do it was to add the shrinking into the gradient. with plain sgd that's totally fine, it comes out the same.

with adam it isn't. adam rescales everything in the gradient, so it was rescaling the decay too. the weights with a history of big gradients, which you'd probably want to keep in check, ended up getting shrunk less than they should. and it sat there in the common implementations, being called weight decay the whole time.

![with plain adam the weight decay gets rescaled along with the gradient. adamw applies the decay straight to the weights](fig:decay.svg)

in 2017 ilya loshchilov and frank hutter [pointed this out](https://arxiv.org/abs/1711.05101) and fixed it by taking the decay out of the gradient and applying it straight to the weights. that's the w in adamw. one small change, and it became the default for the next seven years or so.

keep that fix in mind, because it comes back later.

## muon looks at the whole matrix

adam has a blind spot. it treats your model like one giant list of numbers, where every weight minds its own business. but most of the weights in a transformer aren't a list. they sit in matrices, and a matrix does one job together. adam never looks at that.

muon does. it came out of a hobby-ish corner of the internet, the nanogpt speedrun, where people compete to train a small gpt to a fixed quality as fast as possible. it set a record there in october 2024, and [the write-up](https://kellerjordan.github.io/posts/muon/) came in december.

what they noticed is that when you look at an update as a matrix, it's usually lopsided. a couple of directions are huge and the rest are close to nothing. it's like a group project where two people do all the talking. the quiet ones might have something useful to say, but you'd never know.

so muon takes plain old momentum, the heavy ball from earlier, and before using it, evens it out. every direction gets about the same strength.

![before muon, a couple of directions dominate the update. after muon, every direction has roughly the same strength](fig:directions.svg)

why does that help? the honest answer is that nobody fully knows. the authors' guess is that those quiet directions matter for learning, and they say clearly that it's a guess.

doing this evening out exactly is slow, so muon does it approximately, with five rounds of matrix multiplication, which gpus are very good at. the method is called newton-schulz, and that's where the name comes from: momentum, orthogonalized by newton-schulz. they put the extra cost at under 1% for normal language model training. and it only keeps one extra number per weight where adam keeps two, so it needs less memory as well.

it didn't come from nowhere, btw. [shampoo](https://arxiv.org/abs/1802.09568) was already treating weights as matrices in 2018, and the post credits [a 2024 paper by bernstein and newhouse](https://arxiv.org/abs/2409.20325) for a lot of the thinking.

the result: on the speedrun it was about 1.35x faster. and for a 1.5b model trained to gpt-2 xl level, it took 10 hours on eight h100s where adamw took 13.3.

now the part people skip. muon doesn't replace adamw. it only works on matrices, so norms and biases can't use it, and the embeddings and output layer do better on adamw anyway. so a "muon" run is really both of them at once.

![muon handles the weight matrices in the middle layers. adamw still handles embeddings, norms, biases and the output layer](fig:split.svg)

the adamw killer ships with adamw inside. i find that very funny.

the write-up ended with a list of things the author didn't know yet. three of them are the ones i care about. does it work on really big models? does it work for fine-tuning? does it work for reinforcement learning? it's been two years, so let's check.

## does it scale? yes, after some repairs

in february 2025 the kimi people at moonshot published [muon is scalable for llm training](https://arxiv.org/abs/2502.16982). the title gives away the ending, but plain muon didn't get there by itself. its advantage was shrinking as the models got bigger, and they needed two fixes.

first, the weights kept growing and growing. the fix was weight decay, done the adamw way. yep, the bug fix from 2017. muon needed adamw's one trick to grow up.

second, matrices of different shapes were getting updates of different sizes, just because of how the maths works out. so they rescale each one to match.

with both in, they report that muon needs around 52% of the compute adamw does to reach the same quality. that's the "2x" you'll see quoted everywhere. then they trained moonlight with it, a 16b mixture of experts model with 3b active, on 5.7 trillion tokens.

in july 2025 came [kimi k2](https://arxiv.org/abs/2507.20534), with a trillion parameters, 32b of them active. something else broke on the way there. in a smaller 53b test run, the attention scores, the numbers a model uses to decide which token to look at, shot past 1,000. that's how you get a training run that suddenly blows up. they say this happens with adamw too, but more often with muon.

their fix is called qk-clip. after every step, check each attention head, and if its scores went over a limit, 100 in their case, scale that head's weights back down. it's a speed limiter, basically. with that on, they trained on 15.5 trillion tokens and report not a single loss spike.

so that's a yes. and it wasn't a one-off, [glm-5 and deepseek-v4 were trained with muon too](https://arxiv.org/abs/2606.04058).

but about that 2x. a stanford group [compared ten optimizers](https://arxiv.org/abs/2509.02046) and tuned every one of them properly, adamw included. the best ones, muon among them, were about 1.4x faster than adamw at 0.1b parameters, and only 1.1x at 1.2b. they also found that a commonly used adamw setup gets up to 2x faster if you just fix its learning rate.

those two papers don't agree, and i can't tell you which one is right for a huge model, because neither did the full comparison at that size. what i'd say is that the win is real, and you shouldn't plan your budget around 2x.

## does it help fine-tuning? this is where it gets weird

the moonshot paper had a hint already. they fine-tuned an existing model, qwen2.5-7b, with both optimizers, and it came out about even. but when the model had been *pretrained* with muon, fine-tuning it with muon beat fine-tuning it with adamw. so the two stages seem to like matching.

then in november 2026 a group at carnegie mellon [asked a better question](https://arxiv.org/abs/2611.03633). forget which optimizer you fine-tune with. if you *pretrain* with muon, is the model you get easier to fine-tune later?

they did nearly 600 pretraining runs and 29,000 fine-tuning runs to find out. with a small amount of pretraining data, yes, muon models fine-tune better. they learn the new thing and forget less of the old stuff. but give both enough pretraining data and it flips. the adamw models become the better ones to fine-tune.

![a sketch: with little pretraining data the muon model fine-tunes better, with a lot of data the adamw model does](fig:crossover.svg)

the weird bit is that muon had the lower pretraining loss the whole time. so the number everyone looks at to pick a winner was pointing at the wrong model, if fine-tuning is what you care about. and it usually is, nobody ships a raw base model.

it also flips earlier as models get bigger. on one maths dataset, a 30m model needed 320 tokens of pretraining per parameter before adamw took over. a 600m model needed 10. a normal pretraining run goes past 10 without even trying.

before anyone panics, the biggest model here was 600m, which is tiny. the exact flip point moves around with the dataset too. and there are very good models out there that were pretrained with muon and then fine-tuned plenty. so i don't read this as "muon ruins your model". i read it as "lower loss doesn't mean better model", and that's worth remembering whichever one you use.

## does it help rl? sometimes, and maybe not for the reason you think

rl is how you teach a model by letting it try things and rewarding what works, which is how a lot of agents get trained now. [a 2026 paper](https://arxiv.org/abs/2607.16169) tested muon on exactly that, with qwen2.5 models from 0.5b to 3b doing household tasks in a text game.

on the 0.5b model, in one of their setups, muon finished about 24 percentage points more tasks late in training, averaged over the runs. huge, right? though it swung a lot from run to run, and in some of them the gap was tiny.

then they did something i really respect. they checked how big the steps were. muon's updates were about 3.5 times larger than adamw's. so they took one comparison, where muon got 66% and adamw got 38%, shrank muon's steps to roughly adamw's size and ran it again. it dropped to about 26%. worse than adamw. that's a single comparison, so don't tattoo it on yourself, but it's a pretty loud hint.

so a good part of the win looks like muon taking bigger steps without falling over. that's still useful! adamw couldn't do the same on the small model, when they turned its learning rate up it mostly fell apart. but it's a different story from "muon learns smarter". and on the 3b model, which was already good at the task, a tuned adamw nearly caught up.

## so, should you switch?

here's where i ended up:

- **training from scratch:** try muon. the gain is probably closer to 1.1x to 1.4x than 2x, but that's still a lot of gpu hours, and it saves some memory as well. if you're going to fine-tune it afterwards, pick the winner after fine-tuning, not from the pretraining loss.
- **fine-tuning a model you downloaded:** adamw is a fine default. if the model was pretrained with muon, try muon too.
- **rl:** worth a try, mostly when the model is small and still bad at the task. if it's already good, tuning adamw might get you most of the way.
- **either way:** you're keeping adamw for the embeddings, norms and output layer.

trying it is easy now, since [pytorch ships muon](https://docs.pytorch.org/docs/2.15/generated/torch.optim.Muon.html). just know that it won't split the weights up for you. you make two optimizers and hand each one its own share.

i do think muon is the real thing. it's the first one in years that survived contact with people who had actual money on the line. but look at what it's made of. momentum is decades old, the weight decay fix is adamw's, and adamw is still sitting there doing the embeddings. it didn't kill anything. it moved in.
