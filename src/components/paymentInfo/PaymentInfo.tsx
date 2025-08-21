'use client';
import { useState } from "react";

import { Card, CtaModal, Modal } from "@/components";
import { Balance, Consumption, Detail, Schema } from "@/interfaces";


interface Props{
    data:{
        chargeSchema: Schema;
        balance: Balance;
        paymentDetail: Detail;
        consumption: Consumption;
    } 
}
export const PaymentInfo = ({data}: Props) => {
    const {chargeSchema, balance, paymentDetail, consumption} = data;
    const beneficios = [];

    if( paymentDetail.clarovideoActivo && !(paymentDetail.claroVideoDescripcion?.toLowerCase().includes("con costo")) ){
    beneficios.push('Claro video' + ' ' + paymentDetail.claroVideoDescripcion);
    }
    if(paymentDetail.claroDriveActivo){
    beneficios.push('Claro drive' + ' ' + paymentDetail.claroDriveDescripcion);
    }
    if(paymentDetail.claroMusicaActivo){
    beneficios.push('Claro m&uacute;sica' + ' ' + paymentDetail.claroMusicaDescripcion);
    }
    if(paymentDetail.netflixActivo){
    beneficios.push('Netflix' + ' ' + paymentDetail.netflixDescripcion);
    }
    if(paymentDetail.disneyActivo){
    beneficios.push('Disney' + ' ' + paymentDetail.disneyDescripcion);
    }
    if(paymentDetail.hboActivo){
    beneficios.push('HBO Max' + ' ' + paymentDetail.hboDescripcion);
    }
    if(paymentDetail.youtubePremiumActivo){
    beneficios.push('Youtube' + ' ' + paymentDetail.youtubePremiumDescripcion);
    }
    const redesIncluidas = consumption.consumoPlan?.redesIncluidas;

    const [isPaymentInfoMoldaOpen, setIsPaymentInfoMoldaOpen] = useState<boolean>(false);
    const onCloseModal = () => {
        setIsPaymentInfoMoldaOpen(false);
    }
    const onOpenModal = () => {
        setIsPaymentInfoMoldaOpen(true);
    }
  return (
    <section>
        <Card>
            <div className="PaymentInfo__head">
            <span className="PaymentInfo__type">Mi plan:</span>
            <p className="PaymentInfo__head_title">{chargeSchema.esquemaActual}</p>
            <CtaModal title="Mostrar detalles" onClick={onOpenModal} />
            </div>

            <div className="PaymentInfo__bill">
            <ul>
                <li className="PaymentInfo__item_titleAmount">
                <span className="PaymentInfo__title">Saldo Amigo:</span>
                <span className="PaymentInfo__item_value PaymentInfo__item_valueAmount">
                    ${balance.saldoDTO.saldoAmigo}
                </span>
                </li>
                <li className="">
                <span className="PaymentInfo__title">Vencimiento:</span>
                <span className="PaymentInfo__item_value">{balance.saldoDTO.vigencia}</span>
                </li>
            </ul>
            </div>
        </Card>
        <Modal isOpen={isPaymentInfoMoldaOpen} onClose={onCloseModal} title={chargeSchema.esquemaActual}>
            <ul>
                <li>
                <span className="PlanPackageRechargeDetail__item_title">
                    Fecha de corte:
                </span>
                <span className="PlanPackageRechargeDetail__item_value">
                    {paymentDetail.fechaCorte}
                </span>
                </li>
                {
                    redesIncluidas &&
                    <li>
                        <span className="PlanPackageRechargeDetail__item_title">
                            Redes sociales ilimitadas:
                        </span>
                        <span className="PlanPackageRechargeDetail__item_value">
                            {redesIncluidas.join(", ")}
                        </span>
                    </li>
                }
                
                <li>
                <span className="PlanPackageRechargeDetail__item_title">
                    Minutos indistintos:
                </span>
                <span className="PlanPackageRechargeDetail__item_value">
                    Ilimitados
                </span>
                </li>
                <li>
                <span className="PlanPackageRechargeDetail__item_title">
                    SMS indistintos:
                </span>
                <span className="PlanPackageRechargeDetail__item_value">
                    Ilimitados
                </span>
                </li>
                {
                    (beneficios.length > 0) &&
                    <li>
                        <span className="PlanPackageRechargeDetail__item_title">
                            Beneficios:
                        </span>
                        <span className="PlanPackageRechargeDetail__item_value">
                            {beneficios.join(", ")}
                        </span>
                    </li>

                }
                
            </ul>
        </Modal>
        </section>
  )
}
