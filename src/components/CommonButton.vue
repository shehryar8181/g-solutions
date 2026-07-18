<script setup>
    const props = defineProps({
        text: { type: String, required: true },
        to: { type: String, required: true },
    });
</script>

<template>
    <div class="flex items-center">
        <RouterLink
            class="btn py-3 px-6 font-[600] overflow-hidden rounded-full bg-[var(--secondary-color)] relative"
            :to="to"
        >
            <span class="relative z-10 text-[12px] 2xl:text-[14px] 3xl:text-[18px] text-white text-nowrap">
                {{ text }}
            </span>
        </RouterLink>
        <div class="bg-[var(--primary-color)] p-3 rounded-full">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#fff"
                width="23"
                viewBox="0 0 24 24"
                strokeWidth="{30}"
                stroke="#fff"
                className="size-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                />
            </svg>
        </div>
    </div>
</template>

<style scoped>
.btn::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background-color: var(--primary-color);
    color: var(--secondary-color);
    transform: translateY(100%);
    transition: all ease .4s;
}

.btn:hover::after {
    transform: translateY(0);
}

</style>