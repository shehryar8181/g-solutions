<template>
    <div>
        <section class="wrapper pt-20">
            <article class="flex items-end justify-between">
                <div class="sm:w-1/2">
                    <span class="text-[var(--primary-color)] font-bold mb-3">
                        // FAQ'S
                    </span>
                    <h2 class="mb-3 mt-2 capitalize">
                        Frequently Asked
                        <strong class="italic">Questions</strong>
                    </h2>

                    <p>
                        In today’s digital world, your website is often the
                        first impression customers have business. At agentise,
                        we specialize in crafting stunning, high-performance
                        websites tailored to your online presence stands out and
                        drives results.
                    </p>
                </div>
                <div class="flex items-center gap-2">
                    <span class="font-semibold">More Question?</span>
                    <CommonButton text="Let's Connect" />
                </div>
            </article>

            <article>
                <div
                    v-for="(faq, index) in faqs"
                    :key="index"
                    class="border-b border-zinc-400 py-5"
                >
                    <button
                        class="w-full flex justify-between items-center text-left font-bold cursor-pointer text-md 2xl:text-lg"
                        @click="toggleFaq(index)"
                    >
                        <span>{{ faq.question }}</span>
                        <span
                            class="h-8 w-8 flex items-center justify-center rounded-full bg-black text-white"
                        >
                            {{ faq.isOpen ? "−" : "+" }}
                        </span>
                    </button>

                    <transition name="accordion">
                        <div v-if="faq.isOpen" class="overflow-hidden">
                            <p class="py-2 text-gray-600">{{ faq.answer }}</p>
                        </div>
                    </transition>
                </div>
            </article>
        </section>
    </div>
</template>

<script setup>
    import { ref } from "vue";

    const faqs = ref([
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tempor mi sed dui suscipit, eu vehicula urna elementum. Nam molestie maximus pharetra. Vivamus augue velit.",
            isOpen: false,
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
            answer: "This is the answer to question 2.",
            isOpen: false,
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
            answer: "This is the answer to question 3.",
            isOpen: false,
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
            answer: "This is the answer to question 4.",
            isOpen: false,
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
            answer: "This is the answer to question 5.",
            isOpen: false,
        },
    ]);

    const toggleFaq = (index) => {
        faqs.value = faqs.value.map((faq, i) => ({
            ...faq,
            isOpen: i === index ? !faq.isOpen : false, // Ensures only one stays open
        }));
    };
</script>

<style scoped>
    .accordion-enter-active,
    .accordion-leave-active {
        transition: max-height 0.6s ease-in-out, opacity 0.3s ease-in-out;
        overflow: hidden;
    }

    .accordion-enter-from,
    .accordion-leave-to {
        max-height: 0;
    }

    .accordion-enter-to,
    .accordion-leave-from {
        max-height: 200px; /* Adjust based on content */
    }
</style>