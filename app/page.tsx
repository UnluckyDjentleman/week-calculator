"use client"
import {Button, Card, DatePicker, Flex, Form, Grid, Typography} from "antd"
import { useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { getDifference } from "./utils/get-difference";
import Message from "./types/message";

const {useBreakpoint}=Grid

export default function Home() {

  const screens=useBreakpoint()
  const [form]=Form.useForm()
  const [message, setMessage]=useState<Message>()

  const fontSizeCalculate=screens.xl ? 48 : screens.lg ? 40 : screens.md ? 32 : 24
  const fontSizeTitle=screens.xl ? 24 : 16

  const onFinish=(values: {selected_date: Dayjs})=>{
    setMessage(getDifference(values.selected_date.toDate()))
  }

  const onReset=()=>{
    setMessage(undefined)
    form.resetFields()
  }

  return (
    <section style={{textAlign: 'center', marginTop: 48, marginBottom: 40 }}>
      <Flex vertical align='center' justify="center" gap="middle" style={{ width: '100%' }}>
        <Typography.Text style={{fontSize: fontSizeTitle, color: "#c0c0c0"}}>Выберите дату, для которой хотите посчитать разницу</Typography.Text>
        <Form 
          form={form}
          name="basic" 
          autoComplete="off" 
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          <Form.Item
            name="selected_date"
            rules={[{required: true, message: "Пожалуйста введите дату!!! Данное поле обязательно"}]}
            >
            <DatePicker 
              placeholder="Выберите дату для расчёта"
              minDate={dayjs().subtract(280,'days')}
              maxDate={dayjs()}
              onClear={onReset}
              styles={{
                popup: {
                  container:{
                    backgroundColor: "#141414",
                  }
                },
                suffix: {
                  color: "#f5d76e"
                }
              }}
            >
            </DatePicker>
          </Form.Item>
          <Form.Item>
            <Flex gap="small" justify="center">
              <Button type="primary" htmlType="submit">
                Вычислить
              </Button>
              <Button type="link" onClick={onReset}>
                Очистить форму
              </Button>
            </Flex>
          </Form.Item>
        </Form>
        {
          message&&(
            <Card size="small">
              <Typography.Text style={{fontSize: fontSizeCalculate, fontWeight: "bold"}}>{message.messageText}</Typography.Text>
            </Card>
          )
        }
      </Flex>
    </section>
  );
}
