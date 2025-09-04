<template>
    <div class="my-info-container">
<!--        <el-form ref="userRef" :model="form" :rules="rules" label-width="80px">-->
<!--            <el-form-item label="头像">-->
<!--                <user-avatar/>-->
<!--            </el-form-item>-->
<!--            <el-form-item label="账号" prop="username">-->
<!--                <el-input v-model="form.userName" maxlength="16" disabled/>-->
<!--            </el-form-item>-->
<!--            <el-form-item label="用户昵称" prop="nickName">-->
<!--                <el-input v-model="form.nickName" maxlength="16" />-->
<!--            </el-form-item>-->
<!--            <el-form-item label="手机号码" prop="phonenumber">-->
<!--                <el-input v-model="form.phonenumber" maxlength="11" />-->
<!--            </el-form-item>-->
<!--            <el-form-item label="年龄" prop="age">-->
<!--                <el-input-number v-model="form.age" :max="99999" :controls="false"  :precision="0"/>-->
<!--            </el-form-item>-->
<!--            <el-form-item label="邮箱" prop="email">-->
<!--                <el-input v-model="form.email" maxlength="50" />-->
<!--            </el-form-item>-->
<!--            <el-form-item label="性别">-->
<!--                <el-radio-group v-model="form.sex">-->
<!--                    <el-radio label="0">男</el-radio>-->
<!--                    <el-radio label="1">女</el-radio>-->
<!--                </el-radio-group>-->
<!--            </el-form-item>-->
<!--            <el-form-item label="注册时间" prop="createTime" >-->
<!--                <el-input v-model="form.createTime" maxlength="50" disabled/>-->
<!--            </el-form-item>-->
<!--            <el-form-item label="密码" prop="password">-->
<!--                <el-button  :icon="Edit" @click="modifyPassDialogVisible = true" bg>修改密码</el-button>-->
<!--            </el-form-item>-->
<!--            <el-form-item>-->
<!--                <el-button type="primary" @click="submit">保存</el-button>-->
<!--            </el-form-item>-->
<!--            -->
<!--        </el-form>-->

        <el-tabs v-model="activeTab">
            <el-tab-pane label="基本资料" name="userinfo">
                <el-form ref="userRef" :model="form" :rules="rules" label-width="80px">
                    <el-form-item label="头像">
                        <user-avatar/>
                    </el-form-item>
                    <el-form-item label="账号" prop="username">
                        <el-input v-model="form.userName" maxlength="16" disabled/>
                    </el-form-item>
                    <el-form-item label="用户昵称" prop="nickName">
                        <el-input v-model="form.nickName" maxlength="16" />
                    </el-form-item>
                    <el-form-item label="手机号码" prop="phonenumber">
                        <el-input v-model="form.phonenumber" maxlength="11" />
                    </el-form-item>
                    <el-form-item label="年龄" prop="age">
                        <el-input-number v-model="form.age" :max="99999" :controls="false"  :precision="0"/>
                    </el-form-item>
                    <el-form-item label="邮箱" prop="email">
                        <el-input v-model="form.email" maxlength="50" />
                    </el-form-item>
                    <el-form-item label="性别">
                        <el-radio-group v-model="form.sex">
                            <el-radio label="0">男</el-radio>
                            <el-radio label="1">女</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="注册时间" prop="createTime" >
                        <el-input v-model="form.createTime" maxlength="50" disabled/>
                    </el-form-item>
                    <el-form-item label="密码" prop="password">
                        <el-button  :icon="Edit" @click="modifyPassDialogVisible = true" bg>修改密码</el-button>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="submit">保存</el-button>
                    </el-form-item>

                </el-form>
            </el-tab-pane>
            <el-tab-pane label="第三方应用" name="thirdParty">
                <thirdParty :auths="data.auths" />
            </el-tab-pane>
        </el-tabs>


        <el-dialog title="修改密码"  width="500px" append-to-body  v-model="modifyPassDialogVisible">
            <el-form ref="modifyPassRef" :model="modifyPassForm" :rules="modifyPassRules" label-width="80px">
                <el-form-item label="当前密码" prop="oldPassword">
                    <el-input type="password" v-model="modifyPassForm.oldPassword" maxlength="16" placeholder="请输入当前账号密码" show-password/>
                </el-form-item>
                <el-form-item label="新密码" prop="newPassword">
                    <el-input type="password" v-model="modifyPassForm.newPassword" maxlength="16" placeholder="新密码和当前密码不能相同" show-password/>
                </el-form-item>
                <el-form-item label="确认密码" prop="confirmNewPassword">
                    <el-input type="password" v-model="modifyPassForm.confirmNewPassword" maxlength="16" placeholder="确认密码和新密码保持一致" show-password/>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button type="primary" @click="modifyPass">修改密码</el-button>
                    <el-button @click="cancelModifyPass">取 消</el-button>
                </div>
            </template>
        </el-dialog>

    </div>

</template>

<script setup>
import  UserAvatar from './userAvatar'
import { getUserProfileV2, updateUserPwdV2 } from "@/api/system/user"
import { Edit } from '@element-plus/icons-vue'
import {updateUserProfileV2} from "@/api/system/user.js"
import ThirdParty from "./thirdParty.vue"


const { proxy } = getCurrentInstance();

const activeTab = ref("userinfo");

const equalToPassword = (rule, value, callback) => {
    if (modifyPassForm.value.newPassword !== value) {
        callback(new Error("两次输入的密码不一致"));
    } else {
        callback();
    }
};

const data = reactive({
    form: {},
    rules: {
       nickName: [
           { required: true, message: "用户昵称不能为空", trigger: "blur" },
           { min: 1, max: 20, message: "用户昵称长度必须介于 1 和 20 之间", trigger: "blur" }
       ]
    },
    modifyPassDialogVisible: false,
    modifyPassForm: {},
    modifyPassRules: {
        oldPassword: [
            { required: true, message: "当前密码不能为空", trigger: "blur" },
            { min: 6, max: 20, message: "当前密码长度必须介于 6 和 20 之间", trigger: "blur" }
        ],
        newPassword: [
            { required: true, message: "新密码不能为空", trigger: "blur" },
            { min: 6, max: 20, message: "新密码长度必须介于 6 和 20 之间", trigger: "blur" }
        ],
        confirmNewPassword: [
            { required: true, message: "确认密码不能为空", trigger: "blur" },
            { required: true, validator: equalToPassword, trigger: "blur" }
        ]
    },
    auths: []
});

const { form, rules, modifyPassDialogVisible, modifyPassForm, modifyPassRules } = toRefs(data);




/**
 * 提交保存用户资料
 */
function submit() {
    proxy.$refs["userRef"].validate(valid => {
        if (valid) {
            updateUserProfileV2({
                userId: form.value.userId,
                age: form.value.age,
                email: form.value.email,
                nickName: form.value.nickName,
                phonenumber: form.value.phonenumber,
                sex: form.value.sex
            }).then(response => {
                proxy.$modal.msgSuccess("保存成功");
            });
        }
    });
}

/**
 * 修改密码
 */
function modifyPass() {
    proxy.$refs["modifyPassRef"].validate(valid => {
        if (valid) {
            updateUserPwdV2(modifyPassForm.value.oldPassword, modifyPassForm.value.newPassword).then(response => {
                proxy.$modal.msgSuccess("修改成功");
                data.modifyPassDialogVisible = false;
            });
        }
    });
}

/**
 * 点击密码框取消按钮
 */
function cancelModifyPass() {
    data.modifyPassForm = {};
    data.modifyPassDialogVisible = false
}




/**
 * 查询用户资料
 */
function getUser() {
    getUserProfileV2().then(response => {
        data.form = response.data;
        data.auths = response.otherData.auths;
    });
};


getUser();

</script>
<style lang='scss' scoped>

.my-info-container {
    margin: 10px auto;
    font-size: 14px;
    color: #888888;
    text-align: center;
    align-content: center;
    background-color: white;
    //height: 500px;
    padding: 50px 50px;
}

.developing-img {
    width: 100px;
}

</style>
