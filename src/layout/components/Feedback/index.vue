<template>
    <div class="feedback-container">

        <el-dialog title="意见反馈"  width="500px" append-to-body  v-model="appStore.feedbackDialogVisible">
            <el-form ref="feedbackRef" :model="feedbackForm" :rules="feedbackRules" label-width="80px">
                <el-form-item label="联系方式" prop="contactInfo">
                    <el-input v-model="feedbackForm.contactInfo" placeholder="请输入联系方式" />
                </el-form-item>
                <el-form-item label="反馈图片" prop="imageUrl">
                    <image-upload v-model="feedbackForm.imageUrl" :limit="3" :bizType="5"/>
                </el-form-item>
                <el-form-item label="反馈内容" prop="content">
                    <el-input v-model="feedbackForm.content" type="textarea" placeholder="请输入内容" :rows="5"/>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button type="primary" @click="submitFeedbackForm">提 交</el-button>
                    <el-button @click="cancel">取 消</el-button>
                </div>
            </template>
        </el-dialog>

    </div>

</template>

<script setup>
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import { submitFeedback } from "@/api/system/feedback";


const route = useRoute();
const router = useRouter();
const appStore = useAppStore()
const settingsStore = useSettingsStore()

const { proxy } = getCurrentInstance();
const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);

const data = reactive({
    feedbackForm: {},
    // 反馈表单验证规则
    feedbackRules: {
        contactInfo: [
            { required: true, message: "联系方式不能为空", trigger: "blur" },
            { min: 1, max: 20, message: "联系方式长度必须介于 1 和 64 之间", trigger: "blur" }
        ],
        content: [
            { required: true, message: "反馈内容不能为空", trigger: "blur" }
        ],
    }
});

const { feedbackForm, feedbackRules } = toRefs(data);


/**
 * 提交反馈
 */
function submitFeedbackForm() {
    proxy.$refs["feedbackRef"].validate(valid => {
        if (valid) {
            submitFeedback(feedbackForm.value).then(response => {
                proxy.$modal.msgSuccess("提交反馈成功");
                appStore.feedbackDialogVisible = false;
                feedbackForm.value = {};
            });
        }
    });
}

function cancel() {
    appStore.feedbackDialogVisible = false;
    feedbackForm.value = {};
}


</script>
<style lang='scss' scoped>
@import "@/assets/styles/variables.module.scss";


.feedback-container {


}
</style>
