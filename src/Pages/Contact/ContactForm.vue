<template>
    <div class="wrapper py-20">
        <div class="text-left mb-3">
            <p class="text-yellow-500 font-semibold">// We Can Help</p>
            <h2 class="text-3xl font-bold mb-3">
                Get In <span class="italic">Touch</span>
            </h2>
            <p class="text-gray-600">
                Lorem ipsum dolor sit amet consectetur. Maecenas posuere fusce
                neque porta tempor donec.
            </p>
        </div>

        <div class="flex items-stretch gap-6">
            <!-- Contact Form -->
            <div class="md:w-2/2 bg-white">
                <form @submit.prevent="submitForm">
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-gray-700 font-bold"
                                >Your name*</label
                            >
                            <input
                                type="text"
                                v-model="form.name"
                                placeholder="Enter your full name"
                                class="w-full p-2 border border-zinc-300 rounded-lg"
                            />
                        </div>
                        <div>
                            <label class="block text-gray-700 font-bold"
                                >Your email</label
                            >
                            <input
                                type="email"
                                v-model="form.email"
                                placeholder="Enter your email address"
                                class="w-full p-2 border border-zinc-300 rounded-lg"
                            />
                        </div>
                    </div>
                    <div class="grid md:grid-cols-2 gap-4 mt-4">
                        <div>
                            <label class="block text-gray-700 font-bold"
                                >Phone number*</label
                            >
                            <input
                                type="text"
                                v-model="form.phone"
                                placeholder="Enter your phone number"
                                class="w-full p-2 border border-zinc-300 rounded-lg"
                            />
                        </div>
                        <div>
                            <label class="block text-gray-700 font-bold"
                                >How did you hear about us</label
                            >
                            <select
                                v-model="form.referral"
                                class="w-full p-2 border border-zinc-300 rounded-lg"
                            >
                                <option>Instagram</option>
                                <option>Facebook</option>
                                <option>Google</option>
                                <option>Friends</option>
                            </select>
                        </div>
                    </div>
                    <div class="mt-4">
                        <label class="block text-gray-700 font-bold"
                            >Date and Time available for Call?</label
                        >
                        <input
                            type="date"
                            v-model="form.date"
                            class="w-full p-2 border border-zinc-300 rounded-lg"
                        />
                    </div>
                    <div class="mt-4">
                        <label class="block text-gray-700 font-bold"
                            >Message</label
                        >
                        <textarea
                            v-model="form.message"
                            placeholder="Write your message"
                            class="w-full p-2 border border-zinc-300 h-30 rounded-lg"
                        ></textarea>
                    </div>
                    <CommonButton text="Send Message" />
                </form>
            </div>
            <!-- Contact Details -->
            <div class="w-1/3 space-y-4">
                <div
                    class="bg-[#7AAAD8] text-white p-7 rounded-lg flex flex-col gap-3"
                >
                    <div class="bg-white p-2 rounded-lg w-fit">
                        <img
                            src="../../assets/svgs/PhoneIcon.svg"
                            class="w-8"
                            alt=""
                        />
                    </div>
                    <h3>+01234 567890</h3>
                    <p>Call us directly if you need urgent help.</p>
                </div>
                <div
                    class="bg-[#234067] text-white p-7 rounded-lg flex flex-col gap-3"
                >
                    <div class="bg-white text-blue-800 p-2 rounded-lg w-fit">
                        <img
                            src="../../assets/svgs/Calender.svg"
                            class="w-8"
                            alt=""
                        />
                    </div>
                    <h3>info@Business.com</h3>
                    <p>Email us directly if you need any help.</p>
                </div>
            </div>
        </div>

        <div class="mt-10">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52887706.14540557!2d-161.74454347928352!3d35.99563672201457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54eab584e432360b%3A0x1c3bb99243deb742!2sUnited%20States!5e0!3m2!1sen!2s!4v1741835301549!5m2!1sen!2s" width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
    </div>
</template>
  
  <script setup>
    import { reactive } from "vue";
    import CommonButton from "@/components/CommonButton.vue";

    const form = reactive({
        name: "",
        email: "",
        phone: "",
        referral: "Instagram",
        date: "",
        message: "",
    });

    const submitForm = () => {
        console.log("Form submitted", form);
    };
</script>
  
  <style scoped>
    .container {
        max-width: 900px;
        margin: auto;
    }
</style>
  